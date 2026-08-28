import React, { useState, useEffect } from 'react';
import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import StatBadge from './components/StatBadge';
import CourseTag from './components/CourseTag';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';

// Static template data for simulated API response
const MOCK_API_RESPONSE = [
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
  
  // Task 1: API Simulation states
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Task 2: Live Search query state
  const [searchQuery, setSearchQuery] = useState('');

  // Task 3: Favorites tracking state
  const [favorites, setFavorites] = useState({});

  // Task 5: Sort preference state
  const [sortBy, setSortBy] = useState('default');

  // Task 1: Simulated API Fetch using useEffect & setTimeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(MOCK_API_RESPONSE);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer); // Cleanup timeout on unmount
  }, []);

  // Task 2 & 5: Live Filtering and Sorting logic (Derived State)
  const getFilteredAndSortedStudents = () => {
    // 1. Filter by Name or Major
    let results = students.filter(student =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.major.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // 2. Sort results based on sortBy state
    if (sortBy === 'name') {
      results = [...results].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'gpa') {
      results = [...results].sort((a, b) => b.gpa - a.gpa);
    }

    return results;
  };

  const displayedStudents = getFilteredAndSortedStudents();

  // Task 4: Dynamic Document Title side effect
  useEffect(() => {
    if (loading) {
      document.title = 'Dashboard — Loading...';
    } else {
      document.title = `Dashboard — ${displayedStudents.length} Student${displayedStudents.length === 1 ? '' : 's'}`;
    }
  }, [displayedStudents.length, loading]);

  // Task 3: State lifting callback to track favorites
  const handleToggleFavorite = (id, isFav) => {
    setFavorites(prev => ({
      ...prev,
      [id]: isFav
    }));
  };

  const favoritesCount = Object.values(favorites).filter(Boolean).length;

  // Helper to extract unique courses from mock data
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
      {/* Header featuring favorites count */}
      <DashboardHeader 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        favoritesCount={favoritesCount} 
      />

      <main className="dashboard-content">
        
        {/* Render Controls (Search and Sort) for Dashboard and Students Tabs */}
        {!loading && (activeTab === 'dashboard' || activeTab === 'students') && (
          <div className="controls-panel" style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'center' }}>
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <SortControls sortBy={sortBy} setSortBy={setSortBy} />
          </div>
        )}

        {/* Task 1: Show Loading Spinner */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px 0' }}>
            <div className="loading-spinner"></div>
            <p style={{ marginTop: '15px', color: '#7f8c8d' }}>Fetching students data...</p>
          </div>
        ) : (
          <>
            {/* Render Dashboard Tab: Overview stats and Student Cards */}
            {activeTab === 'dashboard' && (
              <div>
                <div className="dashboard-summary">
                  <StatBadge label="Total Students" value={students.length} />
                  <StatBadge label="Current Semester" value="Fall 2026" />
                </div>

                {displayedStudents.length === 0 ? (
                  <p style={{ textAlign: 'center', color: '#7f8c8d', margin: '40px 0' }}>No students match your search.</p>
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
                        onToggleFavorite={handleToggleFavorite}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Render Students Tab: Just Student Cards */}
            {activeTab === 'students' && (
              displayedStudents.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#7f8c8d', margin: '40px 0' }}>No students match your search.</p>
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
                      onToggleFavorite={handleToggleFavorite}
                    />
                  ))}
                </div>
              )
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
          </>
        )}

      </main>

      <footer className="dashboard-footer">
        <p>Student Dashboard Portal - Lab 02</p>
      </footer>
    </div>
  );
}
