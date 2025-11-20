import React, { useState, useEffect, useCallback } from 'react';
import { 
  getMonthlyTrends, 
  getMonthlyByClass, 
  getHeatmap 
} from '../services/api';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import './Dashboard.css';

const MonthlyTrends = () => {
  const [monthlyTrends, setMonthlyTrends] = useState([]);
  const [monthlyByClass, setMonthlyByClass] = useState([]);
  const [heatmap, setHeatmap] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [trendsRes, classRes, heatmapRes] = await Promise.all([
        getMonthlyTrends(),
        getMonthlyByClass(),
        getHeatmap()
      ]);
      
      setMonthlyTrends(trendsRes.data || []);
      setMonthlyByClass(classRes.data || []);
      setHeatmap(heatmapRes.data || []);
    } catch (error) {
      console.error('Error fetching trends data:', error);
      setError(error.response?.data?.error || error.message || 'Failed to load trends data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Process heatmap data for visualization
  const processHeatmapData = () => {
    const months = [...new Set(heatmap.map(item => item.month))].sort();
    const subjects = [...new Set(heatmap.map(item => item.subject_name))];
    
    return months.map(month => {
      const data = { month };
      subjects.forEach(subject => {
        const item = heatmap.find(h => h.month === month && h.subject_name === subject);
        data[subject] = item ? item.totalHours : 0;
      });
      return data;
    });
  };

  // Get color based on value
  const getHeatmapColor = (value, max) => {
    if (value === 0) return '#f0f0f0';
    const ratio = value / max;
    if (ratio > 0.7) return '#ff4444';
    if (ratio > 0.4) return '#ffaa00';
    if (ratio > 0.2) return '#ffdd00';
    return '#88ff88';
  };

  const heatmapData = processHeatmapData();
  const maxHeatmapValue = Math.max(...heatmap.map(h => h.totalHours), 1);

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="loading">Loading trends data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-page">
        <div className="error-message">
          <h2>⚠️ Error Loading Trends</h2>
          <p>{error}</p>
          <button onClick={fetchData} className="retry-button">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <h2 className="page-title">📅 Monthly Trends</h2>

      {/* Monthly Absence Hours Line Chart */}
      <div className="section">
        <div className="chart-card">
          <h3 className="chart-title">Monthly Absence Hours Trend</h3>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="totalHours" 
                stroke="#667eea" 
                strokeWidth={3}
                name="Total Hours"
                dot={{ fill: '#667eea', r: 5 }}
              />
              <Line 
                type="monotone" 
                dataKey="absenceCount" 
                stroke="#764ba2" 
                strokeWidth={2}
                name="Absence Count"
                dot={{ fill: '#764ba2', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Absences by Class */}
      <div className="section">
        <div className="chart-card">
          <h3 className="chart-title">Monthly Absences by Class</h3>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={monthlyByClass}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="totalHours" fill="#667eea" name="Total Hours">
                {monthlyByClass.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.totalHours > 10 ? '#ff4444' : entry.totalHours > 5 ? '#ffaa00' : '#667eea'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Heatmap by Subject & Month */}
      <div className="section">
        <div className="chart-card">
          <h3 className="chart-title">Absence Heatmap: Subject & Month</h3>
          <div className="heatmap-container">
            <table className="heatmap-table">
              <thead>
                <tr>
                  <th>Month</th>
                  {[...new Set(heatmap.map(h => h.subject_name))].map(subject => (
                    <th key={subject}>{subject}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {heatmapData.map((row, idx) => (
                  <tr key={idx}>
                    <td className="heatmap-month">{row.month}</td>
                    {[...new Set(heatmap.map(h => h.subject_name))].map(subject => (
                      <td 
                        key={subject}
                        className="heatmap-cell"
                        style={{ 
                          backgroundColor: getHeatmapColor(row[subject] || 0, maxHeatmapValue)
                        }}
                      >
                        {row[subject] ? Number(row[subject]).toFixed(1) : '0.0'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="heatmap-legend">
            <span>Low</span>
            <div className="legend-gradient"></div>
            <span>High</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonthlyTrends;

