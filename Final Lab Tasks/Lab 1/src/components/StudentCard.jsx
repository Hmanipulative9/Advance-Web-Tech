import React from 'react';
import PropTypes from 'prop-types';
import CourseTag from './CourseTag';
import StatBadge from './StatBadge';

export default function StudentCard({ name, id, gpa, major, credits, enrolledCourses }) {
  return (
    <div className="student-card">
      {/* Header section with dummy avatar and name/ID */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '15px' }}>
        {/* Simple faceless dummy avatar SVG */}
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
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number.isRequired,
  avatar: PropTypes.string, // Optional prop to comply with original requirements
  enrolledCourses: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      color: PropTypes.string,
    })
  ).isRequired,
};
