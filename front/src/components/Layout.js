import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

const Layout = ({ children }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <h1 className="logo">
            <span className="logo-icon">📊</span>
            Student Absence Dashboard
          </h1>
          <nav className="nav">
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
            >
              Overview
            </Link>
            <Link 
              to="/trends" 
              className={`nav-link ${isActive('/trends') ? 'active' : ''}`}
            >
              Monthly Trends
            </Link>
            <Link 
              to="/risk" 
              className={`nav-link ${isActive('/risk') ? 'active' : ''}`}
            >
              Risk Detection
            </Link>
          </nav>
        </div>
      </header>
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <p>© 2024 School Management System - Student Absence Monitoring</p>
      </footer>
    </div>
  );
};

export default Layout;

