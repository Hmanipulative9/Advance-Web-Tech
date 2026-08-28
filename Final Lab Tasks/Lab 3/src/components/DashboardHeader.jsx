import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { StudentContext } from '../context/StudentContext';
import { ThemeContext } from '../context/ThemeContext';

export default function DashboardHeader({ activeTab, setActiveTab }) {
  // Consume contexts
  const { favoritesCount } = useContext(StudentContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const handleNavClick = (e, tab) => {
    e.preventDefault();
    setActiveTab(tab);
  };

  return (
    <header className="dashboard-header">
      <h1 className="app-title">Student Dashboard</h1>
      <p className="app-tagline">Welcome to the student portal</p>
      
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', margin: '10px 0' }}>
        <span style={{ fontSize: '14px', color: '#e74c3c', fontWeight: 'bold' }}>
          ❤️ Favorites Count: {favoritesCount}
        </span>
        
        {/* Task 1: Light/Dark mode toggle button */}
        <button 
          type="button"
          onClick={toggleTheme}
          className="theme-toggle-btn"
          style={{
            padding: '4px 10px',
            borderRadius: '4px',
            border: '1px solid #ccc',
            backgroundColor: theme === 'light' ? '#f0f0f0' : '#333333',
            color: theme === 'light' ? '#333333' : '#f0f0f0',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '12px',
            outline: 'none',
            transition: 'background-color 0.2s ease, color 0.2s ease'
          }}
        >
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </div>

      <nav className="dashboard-navigation">
        <a 
          href="#dashboard" 
          className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={(e) => handleNavClick(e, 'dashboard')}
        >
          Dashboard
        </a>
        <a 
          href="#students" 
          className={`nav-link ${activeTab === 'students' ? 'active' : ''}`}
          onClick={(e) => handleNavClick(e, 'students')}
        >
          Students
        </a>
        <a 
          href="#courses" 
          className={`nav-link ${activeTab === 'courses' ? 'active' : ''}`}
          onClick={(e) => handleNavClick(e, 'courses')}
        >
          Courses
        </a>
      </nav>
    </header>
  );
}

DashboardHeader.propTypes = {
  activeTab: PropTypes.string.isRequired,
  setActiveTab: PropTypes.func.isRequired,
};
