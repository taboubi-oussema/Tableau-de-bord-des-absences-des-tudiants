import React, { useState, useEffect, useCallback } from 'react';
import { getRiskClasses, getRiskStudents } from '../services/api';
import './Dashboard.css';

const RiskDetection = () => {
  const [riskClasses, setRiskClasses] = useState([]);
  const [riskStudents, setRiskStudents] = useState([]);
  const [classThreshold, setClassThreshold] = useState(50);
  const [studentThreshold, setStudentThreshold] = useState(20);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [classesRes, studentsRes] = await Promise.all([
        getRiskClasses(classThreshold),
        getRiskStudents(studentThreshold)
      ]);
      
      setRiskClasses(classesRes.data);
      setRiskStudents(studentsRes.data);
    } catch (error) {
      console.error('Error fetching risk data:', error);
    } finally {
      setLoading(false);
    }
  }, [classThreshold, studentThreshold]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const getRiskLevel = (hours, threshold) => {
    if (hours >= threshold * 2) return 'high';
    if (hours >= threshold * 1.5) return 'medium';
    return 'low';
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'high': return '#ff4444';
      case 'medium': return '#ffaa00';
      case 'low': return '#88ff88';
      default: return '#f0f0f0';
    }
  };

  if (loading) {
    return <div className="loading">Loading risk detection data...</div>;
  }

  return (
    <div className="dashboard-page">
      <h2 className="page-title">⚠️ Risk Detection</h2>

      {/* Threshold Controls */}
      <div className="threshold-controls">
        <div className="threshold-group">
          <label>Class Risk Threshold (hours):</label>
          <input 
            type="number" 
            value={classThreshold} 
            onChange={(e) => setClassThreshold(Number(e.target.value))}
            min="0"
            className="threshold-input"
          />
        </div>
        <div className="threshold-group">
          <label>Student Risk Threshold (hours):</label>
          <input 
            type="number" 
            value={studentThreshold} 
            onChange={(e) => setStudentThreshold(Number(e.target.value))}
            min="0"
            className="threshold-input"
          />
        </div>
      </div>

      {/* Risk Classes Section */}
      <div className="section">
        <h3 className="section-title">
          🏫 Classes Above Threshold ({classThreshold} hours)
        </h3>
        <div className="risk-indicator">
          <div className="indicator-item">
            <div className="indicator-dot" style={{ backgroundColor: '#ff4444' }}></div>
            <span>High Risk (≥ {classThreshold * 2} hours)</span>
          </div>
          <div className="indicator-item">
            <div className="indicator-dot" style={{ backgroundColor: '#ffaa00' }}></div>
            <span>Medium Risk (≥ {classThreshold * 1.5} hours)</span>
          </div>
          <div className="indicator-item">
            <div className="indicator-dot" style={{ backgroundColor: '#88ff88' }}></div>
            <span>Low Risk (≥ {classThreshold} hours)</span>
          </div>
        </div>

        {riskClasses.length === 0 ? (
          <div className="no-risk-message">
            ✅ No classes above the threshold. All classes are performing well!
          </div>
        ) : (
          <div className="risk-classes-grid">
            {riskClasses.map((cls) => {
              const riskLevel = getRiskLevel(cls.totalHours, classThreshold);
              return (
                <div 
                  key={cls.class_name} 
                  className="risk-class-card"
                  style={{ borderLeft: `5px solid ${getRiskColor(riskLevel)}` }}
                >
                  <div className="risk-class-header">
                    <h4>{cls.class_name}</h4>
                    <span className={`risk-badge risk-${riskLevel}`}>
                      {riskLevel.toUpperCase()}
                    </span>
                  </div>
                  <div className="risk-class-stats">
                    <div className="stat-item">
                      <span className="stat-label">Total Hours:</span>
                      <span className="stat-value">{cls.totalHours ? Number(cls.totalHours).toFixed(1) : 0}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Affected Students:</span>
                      <span className="stat-value">{cls.affectedStudents || 0}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Total Absences:</span>
                      <span className="stat-value">{cls.totalAbsences || 0}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* At-Risk Students Section */}
      <div className="section">
        <h3 className="section-title">
          👤 At-Risk Students (≥ {studentThreshold} hours)
        </h3>
        
        {riskStudents.length === 0 ? (
          <div className="no-risk-message">
            ✅ No students above the threshold. All students are performing well!
          </div>
        ) : (
          <div className="risk-students-table-container">
            <table className="risk-students-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Class</th>
                  <th>Total Hours</th>
                  <th>Absence Count</th>
                  <th>Risk Level</th>
                </tr>
              </thead>
              <tbody>
                {riskStudents.map((student) => {
                  const riskLevel = getRiskLevel(student.totalHours, studentThreshold);
                  return (
                    <tr key={student.id} className={`risk-row risk-${riskLevel}`}>
                      <td>{student.id}</td>
                      <td><strong>{student.name}</strong></td>
                      <td>{student.email || 'N/A'}</td>
                      <td>{student.class_name}</td>
                      <td><strong>{student.totalHours ? Number(student.totalHours).toFixed(1) : 0}</strong></td>
                      <td>{student.absenceCount || 0}</td>
                      <td>
                        <span 
                          className={`risk-badge risk-${riskLevel}`}
                          style={{ backgroundColor: getRiskColor(riskLevel) }}
                        >
                          {riskLevel.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default RiskDetection;

