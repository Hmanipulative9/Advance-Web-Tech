import React from 'react';
import PropTypes from 'prop-types';

export default function StatBadge({ label, value }) {
  return (
    <div className="stat-badge">
      <span className="stat-badge-label">{label}: </span>
      <strong className="stat-badge-value">{value}</strong>
    </div>
  );
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};
