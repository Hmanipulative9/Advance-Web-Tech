import React from 'react';
import PropTypes from 'prop-types';
import CourseTag from './CourseTag';
import StatBadge from './StatBadge';

export default function StudentCard({ name, id, gpa, major, credits, enrolledCourses }) {
  return (
    <div className="student-card">
      <h3 className="student-name">{name}</h3>
      <p className="student-info"><strong>ID:</strong> {id}</p>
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
  enrolledCourses: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      color: PropTypes.string,
    })
  ).isRequired,
};
