import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../../redux/fileSlice';
import './Search.css';

export default function Search() {
  const dispatch = useDispatch();
  const query = useSelector(state => state.files.searchQuery);

  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input 
          type="text" 
          placeholder="Filter workspace files..." 
          value={query}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        />
      </div>
    </div>
  );
}
