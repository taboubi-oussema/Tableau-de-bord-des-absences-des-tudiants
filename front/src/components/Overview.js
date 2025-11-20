import React, { useState, useEffect, useCallback } from 'react';
import { 
  getOverview, 
  getAbsencesByClass, 
  getAbsencesBySubject 
} from '../services/api';
import { 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import './Dashboard.css';

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe', '#43e97b', '#fa709a', '#fee140'];

const Overview = () => {
  const [overview, setOverview] = useState(null);
  const [absencesByClass, setAbsencesByClass] = useState([]);
  const [absencesBySubject, setAbsencesBySubject] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [overviewRes, classRes, subjectRes] = await Promise.all([
        getOverview(),
        getAbsencesByClass(),
        getAbsencesBySubject()
      ]);
      
      setOverview(overviewRes.data);
      setAbsencesByClass(classRes.data || []);
      setAbsencesBySubject(subjectRes.data || []);
    } catch (error) {
      console.error('Error fetching overview data:', error);
      setError(error.response?.data?.error || error.message || 'Failed to load dashboard data. Please check if the backend server is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="loading">Loading dashboard data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-page">
        <div className="error-message">
          <h2>⚠️ Error Loading Dashboard</h2>
          <p>{error}</p>
          <div className="error-help">
            <h3>Please check:</h3>
            <ul>
              <li>Backend server is running on http://localhost:5000</li>
              <li>Database connection is working</li>
              <li>Database 'bi' exists and has data</li>
              <li>No CORS errors in browser console</li>
            </ul>
            <button onClick={fetchData} className="retry-button">Retry</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <h2 className="page-title">📊 Overview Dashboard</h2>
      
      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon">⏱️</div>
          <div className="kpi-content">
            <h3>Total Absence Hours</h3>
            <p className="kpi-value">{overview?.totalHours ? Number(overview.totalHours).toFixed(1) : 0}</p>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon">👥</div>
          <div className="kpi-content">
            <h3>Students with Absences</h3>
            <p className="kpi-value">{overview?.studentsWithAbsences || 0}</p>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon">📈</div>
          <div className="kpi-content">
            <h3>Average Absence per Student</h3>
            <p className="kpi-value">{overview?.avgAbsencePerStudent ? Number(overview.avgAbsencePerStudent).toFixed(1) : 0} hrs</p>
          </div>
        </div>
      </div>

      {/* Top 3 Classes */}
      <div className="section">
        <h3 className="section-title">🏆 Top 3 Most Affected Classes</h3>
        <div className="top-classes">
          {overview?.topClasses?.map((cls, index) => (
            <div key={cls.class_name} className="top-class-card">
              <div className="rank-badge">{index + 1}</div>
              <div className="top-class-info">
                <h4>{cls.class_name}</h4>
                <p>{cls.totalHours ? Number(cls.totalHours).toFixed(1) : 0} hours</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        <div className="chart-card">
          <h3 className="chart-title">Absences by Class</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={absencesByClass}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="class_name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="totalHours" fill="#667eea" name="Total Hours" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Absences by Subject</h3>
          {absencesBySubject && absencesBySubject.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={absencesBySubject.filter(item => item.totalHours > 0)}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ subject_name, totalHours }) => 
                    `${subject_name}: ${totalHours ? Number(totalHours).toFixed(1) : 0}h`
                  }
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="totalHours"
                >
                  {absencesBySubject.filter(item => item.totalHours > 0).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="no-data-message">
              <p>No absence data available for subjects.</p>
              <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
                Make sure absences are recorded with subject information.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Overview;

