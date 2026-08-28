import React from 'react';
import PropTypes from 'prop-types';

export default function CourseTag({ courseName, color }) {
  // Simple style variables for beginner-friendly implementation
  let bgColor = '#e0e0e0';
  let textColor = '#333333';

  if (color === 'purple') {
    bgColor = '#f3e8ff';
    textColor = '#6b21a8';
  } else if (color === 'blue') {
    bgColor = '#dbeafe';
    textColor = '#1e40af';
  } else if (color === 'cyan') {
    bgColor = '#ecfeff';
    textColor = '#0991b2';
  } else if (color === 'emerald') {
    bgColor = '#d1fae5';
    textColor = '#065f46';
  } else if (color === 'orange') {
    bgColor = '#ffedd5';
    textColor = '#9a3412';
  } else if (color === 'rose') {
    bgColor = '#ffe4e6';
    textColor = '#9f1239';
  } else if (color === 'violet') {
    bgColor = '#ede9fe';
    textColor = '#5b21b6';
  } else if (color === 'amber') {
    bgColor = '#fef3c7';
    textColor = '#92400e';
  } else if (color === 'teal') {
    bgColor = '#ccfbf1';
    textColor = '#0f766e';
  } else if (color === 'pink') {
    bgColor = '#fce7f3';
    textColor = '#9d174d';
  } else if (color === 'indigo') {
    bgColor = '#e0e7ff';
    textColor = '#3730a3';
  }

  const style = {
    backgroundColor: bgColor,
    color: textColor,
    padding: '4px 8px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 'bold',
    display: 'inline-block',
    marginRight: '6px',
    marginBottom: '6px',
  };

  return (
    <span style={style}>
      {courseName}
    </span>
  );
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.string,
};
