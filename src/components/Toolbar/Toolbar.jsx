import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleMobileSidebar } from '../../redux/fileSlice';
import './Toolbar.css';

export default function Toolbar({ onCreateClick }) {
  const dispatch = useDispatch();
  const currentFolderId = useSelector(state => state.files.currentFolderId);

  return (
    <div className="toolbar">
      <button className="menu-toggle-btn" onClick={() => dispatch(toggleMobileSidebar())}>☰</button>
      <div className="branding">
        <span className="logo-icon">⚡</span>
        <h1>DevOps File Explorer Pro</h1>
      </div>
      <div className="action-buttons">
        <button className="btn btn-file" onClick={() => onCreateClick('file')}>📄 + File</button>
        <button className="btn btn-folder" onClick={() => onCreateClick('folder')}>📁 + Folder</button>
      </div>
    </div>
  );
}
