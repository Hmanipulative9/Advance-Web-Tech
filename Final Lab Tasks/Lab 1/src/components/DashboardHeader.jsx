import React from 'react';

export default function DashboardHeader() {
  return (
    <header className="dashboard-header">
      <h1 className="app-title">Student Dashboard</h1>
      <p className="app-tagline">Welcome to the student portal</p>
      
      <nav className="dashboard-navigation">
        <a href="#dashboard" className="nav-link active">Home</a>
        <a href="#students" className="nav-link">Students</a>
        <a href="#courses" className="nav-link">Courses</a>
      </nav>
    </header>
  );
}
