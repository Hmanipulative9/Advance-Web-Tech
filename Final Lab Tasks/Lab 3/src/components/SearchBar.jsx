import React, { useContext } from 'react';
import { StudentContext } from '../context/StudentContext';

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useContext(StudentContext);

  return (
    <div className="search-bar-container">
      <input
        type="text"
        className="search-input"
        placeholder="Search by name or major..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}
