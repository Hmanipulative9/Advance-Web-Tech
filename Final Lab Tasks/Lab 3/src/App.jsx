import React, { useState, useEffect, useContext } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { StudentProvider, StudentContext } from './context/StudentContext';
import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import StatBadge from './components/StatBadge';
import CourseTag from './components/CourseTag';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';
import AddStudentForm from './components/AddStudentForm';

function DashboardContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Consume global states from StudentContext
  const { students, loading, searchQuery, sortBy } = useContext(StudentContext);

  // Derived Filtering and Sorting Logic
  const getFilteredAndSortedStudents = () => {
    let results = students.filter(student =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.major.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (sortBy === 'name') {
      results = [...results].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'gpa') {
      results = [...results].sort((a, b) => b.gpa - a.gpa);
    }

    return results;
  };

  const displayedStudents = getFilteredAndSortedStudents();

  // Dynamic Browser Tab Title side effect
  useEffect(() => {
    if (loading) {
      document.title = 'Dashboard — Loading...';
    } else {
      document.title = `Dashboard — ${displayedStudents.length} Student${displayedStudents.length === 1 ? '' : 's'}`;
    }
  }, [displayedStudents.length, loading]);

  // Extract unique courses dynamically
  const getUniqueCourses = () => {
    const courseMap = {};
    students.forEach(student => {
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
      {/* Header consuming tabs selection */}
      <DashboardHeader activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="dashboard-content">
        
        {/* Render Search/Sort controls for Dashboard and Students Tab */}
        {!loading && (activeTab === 'dashboard' || activeTab === 'students') && (
          <div 
            className="controls-panel" 
            style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: '15px', 
              justifyContent: 'space-between', 
              marginBottom: '20px', 
              alignItems: 'center' 
            }}
          >
            <SearchBar />
            <SortControls />
          </div>
        )}

        {/* Loading Spinner */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px 0' }}>
            <div className="loading-spinner"></div>
            <p style={{ marginTop: '15px', color: '#7f8c8d' }}>Retrieving student database...</p>
          </div>
        ) : (
          <>
            {/* Render Dashboard Tab: Registration Form, Stats and Student List */}
            {activeTab === 'dashboard' && (
              <div>
                {/* Task 3 & 4: New Student Registration Form */}
                <AddStudentForm />

                <div className="dashboard-summary">
                  <StatBadge label="Total Students" value={students.length} />
                  <StatBadge label="Current Semester" value="Fall 2026" />
                </div>

                {displayedStudents.length === 0 ? (
                  <p style={{ textAlign: 'center', color: '#7f8c8d', margin: '40px 0' }}>
                    No students match your search filter.
                  </p>
                ) : (
                  <div className="student-list">
                    {displayedStudents.map((student) => (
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
              </div>
            )}

            {/* Render Students Tab: Just Student List */}
            {activeTab === 'students' && (
              displayedStudents.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#7f8c8d', margin: '40px 0' }}>
                  No students match your search filter.
                </p>
              ) : (
                <div className="student-list">
                  {displayedStudents.map((student) => (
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
              )
            )}

            {/* Render Courses Tab: Course Catalog */}
            {activeTab === 'courses' && (
              <div 
                style={{ 
                  backgroundColor: 'var(--card-bg)', 
                  border: '1px solid var(--border-color)', 
                  color: 'var(--text-color)',
                  padding: '20px', 
                  borderRadius: 'var(--border-radius)' 
                }}
              >
                <h2 style={{ marginTop: 0, marginBottom: '5px' }}>Course Directory</h2>
                <p style={{ color: '#7f8c8d', fontSize: '14px', marginBottom: '20px', marginTop: 0 }}>
                  The following subjects are currently offered:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {uniqueCourses.length === 0 ? (
                    <p style={{ color: '#7f8c8d', fontStyle: 'italic' }}>No active courses enrolled.</p>
                  ) : (
                    uniqueCourses.map((course, idx) => (
                      <CourseTag 
                        key={idx} 
                        courseName={course.name} 
                        color={course.color} 
                      />
                    ))
                  )}
                </div>
              </div>
            )}
          </>
        )}

      </main>

      <footer className="dashboard-footer">
        <p>Student Dashboard Portal - Lab 03</p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <StudentProvider>
        <DashboardContent />
      </StudentProvider>
    </ThemeProvider>
  );
}
