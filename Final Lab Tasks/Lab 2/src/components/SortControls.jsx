import React from 'react';
import PropTypes from 'prop-types';

export default function SortControls({ sortBy, setSortBy }) {
  return (
    <div className="sort-controls-container">
      <span className="sort-label">Sort by: </span>
      
      <button
        type="button"
        className={`sort-btn ${sortBy === 'default' ? 'active' : ''}`}
        onClick={() => setSortBy('default')}
      >
        Default
      </button>

      <button
        type="button"
        className={`sort-btn ${sortBy === 'name' ? 'active' : ''}`}
        onClick={() => setSortBy('name')}
      >
        Name (A–Z)
      </button>

      <button
        type="button"
        className={`sort-btn ${sortBy === 'gpa' ? 'active' : ''}`}
        onClick={() => setSortBy('gpa')}
      >
        GPA (High to Low)
      </button>
    </div>
  );
}

SortControls.propTypes = {
  sortBy: PropTypes.string.isRequired,
  setSortBy: PropTypes.func.isRequired,
};
