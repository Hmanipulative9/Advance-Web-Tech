import React, { useState } from 'react';
import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import StatBadge from './components/StatBadge';
import CourseTag from './components/CourseTag';

// Mock student records
const STUDENTS_DATA = [
  {
    id: 'STU-2026-081',
    name: 'Aria Vance',
    major: 'Computer Science',
    gpa: 3.95,
    credits: 104,
    enrolledCourses: [
      { name: 'Advanced Web Tech', color: 'purple' },
      { name: 'Artificial Intelligence', color: 'blue' },
      { name: 'Database Systems', color: 'cyan' },
    ],
  },
  {
    id: 'STU-2026-092',
    name: 'Liam Chen',
    major: 'Data Science',
    gpa: 3.82,
    credits: 92,
    enrolledCourses: [
      { name: 'Machine Learning', color: 'emerald' },
      { name: 'Big Data Analytics', color: 'orange' },
      { name: 'Linear Algebra', color: 'pink' },
    ],
  },
  {
    id: 'STU-2026-074',
    name: 'Elena Rostova',
    major: 'Cyber Security',
    gpa: 3.70,
    credits: 88,
    enrolledCourses: [
      { name: 'Network Security', color: 'rose' },
      { name: 'Cryptography', color: 'violet' },
      { name: 'Ethical Hacking', color: 'amber' },
    ],
  },
  {
    id: 'STU-2026-045',
    name: 'Marcus Brody',
    major: 'Software Engineering',
    gpa: 3.48,
    credits: 112,
    enrolledCourses: [
      { name: 'Software Architecture', color: 'blue' },
      { name: 'DevOps & CI/CD', color: 'teal' },
      { name: 'Human-Computer Interaction', color: 'indigo' },
    ],
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Helper to extract unique courses from the mock data
  const getUniqueCourses = () => {
    const courseMap = {};
    STUDENTS_DATA.forEach(student => {
      student.enrolledCourses.forEach(course => {
        courseMap[course.name] = course.color;
      });
    });
    return Object.keys(courseMap).map(name => ({
      name,
      color: courseMap[name]
    }));
  };

  const uniqueCourses = getUniqueCourses();

  return (
    <div className="app-container">
      {/* Pass tab states to navigation header */}
      <DashboardHeader activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="dashboard-content">
        
        {/* Render Dashboard Tab: Overview stats and Student Cards */}
        {activeTab === 'dashboard' && (
          <div>
            <div className="dashboard-summary">
              <StatBadge label="Total Students" value={STUDENTS_DATA.length} />
              <StatBadge label="Current Semester" value="Fall 2026" />
            </div>

            <div className="student-list">
              {STUDENTS_DATA.map((student) => (
                <StudentCard
                  key={student.id}
                  id={student.id}
                  name={student.name}
                  major={student.major}
                  gpa={student.gpa}
                  credits={student.credits}
                  enrolledCourses={student.enrolledCourses}
                />
              ))}
            </div>
          </div>
        )}

        {/* Render Students Tab: Just Student Cards */}
        {activeTab === 'students' && (
          <div className="student-list">
            {STUDENTS_DATA.map((student) => (
              <StudentCard
                key={student.id}
                id={student.id}
                name={student.name}
                major={student.major}
                gpa={student.gpa}
                credits={student.credits}
                enrolledCourses={student.enrolledCourses}
              />
            ))}
          </div>
        )}

        {/* Render Courses Tab: List of unique course offerings */}
        {activeTab === 'courses' && (
          <div 
            style={{ 
              backgroundColor: '#ffffff', 
              border: '1px solid #ddd', 
              padding: '20px', 
              borderRadius: '6px' 
            }}
          >
            <h2 style={{ marginTop: 0, marginBottom: '5px' }}>Course Directory</h2>
            <p style={{ color: '#7f8c8d', fontSize: '14px', marginBottom: '20px', marginTop: 0 }}>
              The following subjects are currently offered:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {uniqueCourses.map((course, idx) => (
                <CourseTag 
                  key={idx} 
                  courseName={course.name} 
                  color={course.color} 
                />
              ))}
            </div>
          </div>
        )}

      </main>

      <footer className="dashboard-footer">
        <p>Student Dashboard Portal - Lab 01</p>
      </footer>
    </div>
  );
}
