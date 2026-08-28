import React, { useState, useContext } from 'react';
import PropTypes from 'prop-types';
import CourseTag from './CourseTag';
import StatBadge from './StatBadge';
import { StudentContext } from '../context/StudentContext';

export default function StudentCard({ name, id, gpa, major, credits, enrolledCourses }) {
  const { favorites, toggleFavorite, removeStudent } = useContext(StudentContext);

  // Initialize local favorite state synced with the context
  const [isFavorite, setIsFavorite] = useState(!!favorites[id]);

  const handleFavoriteClick = () => {
    const nextVal = !isFavorite;
    setIsFavorite(nextVal);
    toggleFavorite(id, nextVal);
  };

  return (
    <div className="student-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '15px' }}>
        <svg 
          viewBox="0 0 24 24" 
          width="40" 
          height="40" 
          style={{ 
            fill: '#7f8c8d', 
            backgroundColor: '#e2e8f0', 
            borderRadius: '50%', 
            padding: '6px' 
          }}
        >
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
        
        <div>
          <h3 className="student-name" style={{ margin: 0, fontSize: '18px' }}>{name}</h3>
          <span style={{ fontSize: '12px', color: '#7f8c8d', fontFamily: 'monospace' }}>{id}</span>
        </div>

        {/* Favorite toggle button */}
        <button 
          type="button"
          onClick={handleFavoriteClick}
          className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '20px',
            color: isFavorite ? '#e74c3c' : '#bdc3c7',
            outline: 'none',
            padding: '4px',
            marginLeft: 'auto',
            transition: 'transform 0.1s ease'
          }}
          title={isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>

      <p className="student-info"><strong>Major:</strong> {major}</p>

      <div className="student-courses">
        <h4 className="courses-title">Enrolled Courses:</h4>
        <div className="courses-list">
          {enrolledCourses.map((course, index) => (
            <CourseTag 
              key={index} 
              courseName={course.name} 
              color={course.color} 
            />
          ))}
        </div>
      </div>

      <div className="student-stats">
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
        <StatBadge label="Credits" value={credits} />
      </div>

      {/* Task 5: Remove Student button */}
      <button
        type="button"
        onClick={() => removeStudent(id)}
        className="remove-student-btn"
        style={{
          backgroundColor: '#e74c3c',
          color: '#ffffff',
          border: 'none',
          padding: '6px 12px',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: 'bold',
          fontSize: '12px',
          marginTop: '15px',
          width: '100%',
          outline: 'none',
          transition: 'background-color 0.2s ease'
        }}
      >
        Remove Student
      </button>
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number.isRequired,
  enrolledCourses: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      color: PropTypes.string,
    })
  ).isRequired,
};
