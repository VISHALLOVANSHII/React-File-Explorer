import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFolder, selectFile, setCurrentFolder, moveNode } from '../../redux/fileSlice';
import './TreeNode.css';

export default function TreeNode({ node, onRename, onDelete }) {
  const dispatch = useDispatch();
  const currentFolderId = useSelector(state => state.files.currentFolderId);
  const activeFile = useSelector(state => state.files.activeFile);

  const handleSelect = (e) => {
    e.stopPropagation();
    if (node.type === 'folder') {
      dispatch(toggleFolder(node));
      dispatch(setCurrentFolder(node.id));
    } else {
      dispatch(selectFile(node));
    }
  };

  const handleDragStart = (e) => {
    e.stopPropagation();
    e.dataTransfer.setData("text/plain", node.id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    if (node.type === 'folder') {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const draggedNodeId = e.dataTransfer.getData("text/plain");
    if (draggedNodeId && draggedNodeId !== node.id) {
      dispatch(moveNode({ nodeId: draggedNodeId, targetFolderId: node.id }));
    }
  };

  const isSelected = node.type === 'file' ? activeFile?.id === node.id : currentFolderId === node.id;
  const nodeClassName = "tree-node " + (isSelected ? "active " : "") + node.type;

  return (
    <div className="tree-node-wrapper">
      <div 
        className={nodeClassName}
        onClick={handleSelect}
        draggable={node.id !== 'root'}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <span className="arrow-indicator">
          {node.type === 'folder' ? (node.isOpen ? '▼ ' : '▶ ') : ''}
        </span>
        <span className="icon">{node.type === 'folder' ? '📁' : '📄'}</span>
        <span className="name">{node.name}</span>
        
        {node.id !== 'root' && (
          <div className="actions">
            <button title="Rename" onClick={(e) => { e.stopPropagation(); onRename(node); }}>✏️</button>
            <button title="Delete" onClick={(e) => { e.stopPropagation(); onDelete(node.id); }}>❌</button>
          </div>
        )}
      </div>
      
      {node.type === 'folder' && node.isOpen && node.children && (
        <div className="nested-children">
          {node.children.map(child => (
            <TreeNode key={child.id} node={child} onRename={onRename} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
