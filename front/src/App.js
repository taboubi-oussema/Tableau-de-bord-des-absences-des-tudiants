import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Overview from './components/Overview';
import MonthlyTrends from './components/MonthlyTrends';
import RiskDetection from './components/RiskDetection';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/trends" element={<MonthlyTrends />} />
          <Route path="/risk" element={<RiskDetection />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
