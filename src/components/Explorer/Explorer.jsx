import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateFileContent } from '../../redux/fileSlice';
import EmptyState from '../Common/EmptyState';
import './Explorer.css';

export default function Explorer() {
  const dispatch = useDispatch();
  const activeFile = useSelector(state => state.files.activeFile);

  if (!activeFile) {
    return <EmptyState />;
  }

  const handleContentChange = (e) => {
    dispatch(updateFileContent({ id: activeFile.id, content: e.target.value }));
  };

  return (
    <div className="explorer-panel">
      <div className="file-header">
        <div className="meta-info">
          <span className="file-tag">Active Asset (Editable)</span>
          <h2> {activeFile.name}</h2>
        </div>
      </div>
      <div className="file-content" style={{ padding: 0 }}>
        <textarea
          className="code-editor-textarea"
          value={activeFile.content || ""}
          onChange={handleContentChange}
          placeholder="// Type your code configuration here..."
          spellCheck="false"
        />
      </div>
    </div>
  );
}
