const express = require('express');
const router = express.Router();
const db = require('../db');

// Get Overview KPIs
router.get('/overview', async (req, res) => {
  try {
    // Total Absence Hours
    const [totalHours] = await db.execute(
      `SELECT COALESCE(SUM(hours), 0) as totalHours FROM absences`
    );

    // Number of Students with Absences
    const [studentsWithAbsences] = await db.execute(
      `SELECT COUNT(DISTINCT student_id) as count FROM absences`
    );

    // Average Absence per Student
    const [avgAbsence] = await db.execute(
      `SELECT COALESCE(AVG(hours), 0) as avgHours 
       FROM (
         SELECT student_id, SUM(hours) as hours 
         FROM absences 
         GROUP BY student_id
       ) as student_totals`
    );

    // Top 3 Most Affected Classes
    const [topClasses] = await db.execute(
      `SELECT c.class_name, COALESCE(SUM(a.hours), 0) as totalHours
       FROM classes c
       LEFT JOIN students s ON c.id = s.class_id
       LEFT JOIN absences a ON s.id = a.student_id
       GROUP BY c.id, c.class_name
       ORDER BY totalHours DESC
       LIMIT 3`
    );

    res.json({
      totalHours: parseFloat(totalHours[0].totalHours) || 0,
      studentsWithAbsences: parseInt(studentsWithAbsences[0].count) || 0,
      avgAbsencePerStudent: parseFloat(avgAbsence[0].avgHours) || 0,
      topClasses: topClasses.map(cls => ({
        ...cls,
        totalHours: parseFloat(cls.totalHours) || 0
      }))
    });
  } catch (error) {
    console.error('Error fetching overview:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get Absences by Class
router.get('/absences-by-class', async (req, res) => {
  try {
    const [results] = await db.execute(
      `SELECT c.class_name, COALESCE(SUM(a.hours), 0) as totalHours, COUNT(DISTINCT a.student_id) as studentCount
       FROM classes c
       LEFT JOIN students s ON c.id = s.class_id
       LEFT JOIN absences a ON s.id = a.student_id
       GROUP BY c.id, c.class_name
       ORDER BY totalHours DESC`
    );
    res.json(results.map(item => ({
      ...item,
      totalHours: parseFloat(item.totalHours) || 0,
      studentCount: parseInt(item.studentCount) || 0
    })));
  } catch (error) {
    console.error('Error fetching absences by class:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get Absences by Subject
router.get('/absences-by-subject', async (req, res) => {
  try {
    const [results] = await db.execute(
      `SELECT sub.subject_name, COALESCE(SUM(a.hours), 0) as totalHours, COUNT(a.id) as absenceCount
       FROM subjects sub
       LEFT JOIN absences a ON sub.id = a.subject_id
       GROUP BY sub.id, sub.subject_name
       HAVING totalHours > 0
       ORDER BY totalHours DESC`
    );
    
    const formatted = results.map(item => ({
      ...item,
      totalHours: parseFloat(item.totalHours) || 0,
      absenceCount: parseInt(item.absenceCount) || 0
    }));
    
    console.log('Absences by Subject:', formatted.length, 'subjects with data');
    res.json(formatted);
  } catch (error) {
    console.error('Error fetching absences by subject:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get Monthly Trends
router.get('/monthly-trends', async (req, res) => {
  try {
    const [results] = await db.execute(
      `SELECT 
         DATE_FORMAT(date, '%Y-%m') as month,
         SUM(hours) as totalHours,
         COUNT(*) as absenceCount
       FROM absences
       GROUP BY DATE_FORMAT(date, '%Y-%m')
       ORDER BY month ASC`
    );
    res.json(results.map(item => ({
      ...item,
      totalHours: parseFloat(item.totalHours) || 0,
      absenceCount: parseInt(item.absenceCount) || 0
    })));
  } catch (error) {
    console.error('Error fetching monthly trends:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get Monthly Absences by Class
router.get('/monthly-by-class', async (req, res) => {
  try {
    const [results] = await db.execute(
      `SELECT 
         c.class_name,
         DATE_FORMAT(a.date, '%Y-%m') as month,
         SUM(a.hours) as totalHours
       FROM absences a
       JOIN students s ON a.student_id = s.id
       JOIN classes c ON s.class_id = c.id
       GROUP BY c.class_name, DATE_FORMAT(a.date, '%Y-%m')
       ORDER BY month ASC, totalHours DESC`
    );
    res.json(results.map(item => ({
      ...item,
      totalHours: parseFloat(item.totalHours) || 0
    })));
  } catch (error) {
    console.error('Error fetching monthly by class:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get Heatmap Data (Subject & Month)
router.get('/heatmap', async (req, res) => {
  try {
    const [results] = await db.execute(
      `SELECT 
         sub.subject_name,
         DATE_FORMAT(a.date, '%Y-%m') as month,
         SUM(a.hours) as totalHours
       FROM absences a
       JOIN subjects sub ON a.subject_id = sub.id
       GROUP BY sub.subject_name, DATE_FORMAT(a.date, '%Y-%m')
       ORDER BY month ASC, totalHours DESC`
    );
    res.json(results.map(item => ({
      ...item,
      totalHours: parseFloat(item.totalHours) || 0
    })));
  } catch (error) {
    console.error('Error fetching heatmap data:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get Risk Detection - Classes above threshold
router.get('/risk-classes', async (req, res) => {
  try {
    const threshold = req.query.threshold || 50; // Default threshold: 50 hours
    
    const [results] = await db.execute(
      `SELECT 
         c.class_name,
         COALESCE(SUM(a.hours), 0) as totalHours,
         COUNT(DISTINCT a.student_id) as affectedStudents,
         COUNT(a.id) as totalAbsences
       FROM classes c
       LEFT JOIN students s ON c.id = s.class_id
       LEFT JOIN absences a ON s.id = a.student_id
       GROUP BY c.id, c.class_name
       HAVING totalHours >= ?
       ORDER BY totalHours DESC`,
      [threshold]
    );
    res.json(results.map(item => ({
      ...item,
      totalHours: parseFloat(item.totalHours) || 0,
      affectedStudents: parseInt(item.affectedStudents) || 0,
      totalAbsences: parseInt(item.totalAbsences) || 0
    })));
  } catch (error) {
    console.error('Error fetching risk classes:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get At-Risk Students
router.get('/risk-students', async (req, res) => {
  try {
    const threshold = req.query.threshold || 20; // Default threshold: 20 hours
    
    const [results] = await db.execute(
      `SELECT 
         s.id,
         s.name,
         s.email,
         c.class_name,
         COALESCE(SUM(a.hours), 0) as totalHours,
         COUNT(a.id) as absenceCount
       FROM students s
       JOIN classes c ON s.class_id = c.id
       LEFT JOIN absences a ON s.id = a.student_id
       GROUP BY s.id, s.name, s.email, c.class_name
       HAVING totalHours >= ?
       ORDER BY totalHours DESC`,
      [threshold]
    );
    res.json(results.map(item => ({
      ...item,
      totalHours: parseFloat(item.totalHours) || 0,
      absenceCount: parseInt(item.absenceCount) || 0
    })));
  } catch (error) {
    console.error('Error fetching risk students:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get All Classes
router.get('/classes', async (req, res) => {
  try {
    const [results] = await db.execute('SELECT * FROM classes ORDER BY class_name');
    res.json(results);
  } catch (error) {
    console.error('Error fetching classes:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get All Subjects
router.get('/subjects', async (req, res) => {
  try {
    const [results] = await db.execute('SELECT * FROM subjects ORDER BY subject_name');
    res.json(results);
  } catch (error) {
    console.error('Error fetching subjects:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get All Students
router.get('/students', async (req, res) => {
  try {
    const [results] = await db.execute(
      `SELECT s.*, c.class_name 
       FROM students s 
       JOIN classes c ON s.class_id = c.id 
       ORDER BY s.name`
    );
    res.json(results);
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ error: error.message });
  }
});

// Add Absence
router.post('/absences', async (req, res) => {
  try {
    const { student_id, subject_id, date, hours, reason } = req.body;
    
    const [result] = await db.execute(
      `INSERT INTO absences (student_id, subject_id, date, hours, reason) 
       VALUES (?, ?, ?, ?, ?)`,
      [student_id, subject_id, date, hours, reason || null]
    );
    
    res.json({ id: result.insertId, message: 'Absence recorded successfully' });
  } catch (error) {
    console.error('Error adding absence:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

