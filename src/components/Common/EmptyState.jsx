import React from 'react';
import './EmptyState.css';

export default function EmptyState({ message }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">📂</div>
      <p>{message || "No file active. Select a code standard template asset to preview contents."}</p>
    </div>
  );
}
