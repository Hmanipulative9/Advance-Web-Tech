import React, { createContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';

export const StudentContext = createContext();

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

export function StudentProvider({ children }) {
  // Sync state initialization with localStorage dynamically to avoid useEffect layout cascades
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem('students');
    return savedStudents ? JSON.parse(savedStudents) : [];
  });
  
  const [loading, setLoading] = useState(() => {
    const savedStudents = localStorage.getItem('students');
    return !savedStudents; // loading is true only if no data has been saved yet
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [favorites, setFavorites] = useState(() => {
    const savedFavs = localStorage.getItem('favorites');
    return savedFavs ? JSON.parse(savedFavs) : {};
  });

  // Rehydrate student list via simulated delay if empty on first application launch
  useEffect(() => {
    const savedStudents = localStorage.getItem('students');
    if (!savedStudents) {
      const timer = setTimeout(() => {
        setStudents(MOCK_API_RESPONSE);
        setLoading(false);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  // Persist students to localStorage
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('students', JSON.stringify(students));
    }
  }, [students, loading]);

  // Persist favorites to localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addStudent = (newStudent) => {
    setStudents(prev => [...prev, newStudent]);
  };

  const removeStudent = (id) => {
    setStudents(prev => prev.filter(student => student.id !== id));
    setFavorites(prev => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const toggleFavorite = (id, isFav) => {
    setFavorites(prev => ({
      ...prev,
      [id]: isFav
    }));
  };

  const favoritesCount = Object.values(favorites).filter(Boolean).length;

  return (
    <StudentContext.Provider
      value={{
        students,
        loading,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        favorites,
        toggleFavorite,
        favoritesCount,
        addStudent,
        removeStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
