import React from 'react';
import PropTypes from 'prop-types';

export default function DashboardHeader({ activeTab, setActiveTab, favoritesCount }) {
  // Simple handler to switch tabs
  const handleNavClick = (e, tab) => {
    e.preventDefault();
    setActiveTab(tab);
  };

  return (
    <header className="dashboard-header">
      <h1 className="app-title">Student Dashboard</h1>
      <p className="app-tagline">Welcome to the student portal</p>
      
      {/* Show favorite count inside the header */}
      <div className="favorites-indicator" style={{ marginBox: '10px 0', fontSize: '14px', color: '#e74c3c', fontWeight: 'bold' }}>
        ❤️ Favorites Count: {favoritesCount}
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
  favoritesCount: PropTypes.number.isRequired,
};
