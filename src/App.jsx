import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Sidebar from './components/Sidebar/Sidebar';
import Explorer from './components/Explorer/Explorer';
import Toolbar from './components/Toolbar/Toolbar';
import RenameModal from './components/Modal/RenameModal';
import DeleteModal from './components/Modal/DeleteModal';
import { addItem } from './redux/fileSlice';
import { validateName } from './utils/validation';
import './App.css';

export default function App() {
  const dispatch = useDispatch();
  const currentFolderId = useSelector(state => state.files.currentFolderId);
  
  const [activeRenameNode, setActiveRenameNode] = useState(null);
  const [activeDeleteId, setActiveDeleteId] = useState(null);

  const handleCreateItem = (type) => {
    const targetName = prompt("Enter new " + type + " name:");
    if (targetName !== null) {
      const error = validateName(targetName, []);
      if (error) {
        alert("Validation Error: " + error);
        return;
      }
      dispatch(addItem({ parentId: currentFolderId, name: targetName.trim(), type }));
    }
  };

  return (
    <div className="app-container">
      <Toolbar onCreateClick={handleCreateItem} />
      <div className="main-layout">
        <Sidebar 
          onRename={(node) => setActiveRenameNode(node)} 
          onDelete={(id) => setActiveDeleteId(id)} 
        />
        <Explorer />
      </div>

      {activeRenameNode && (
        <RenameModal node={activeRenameNode} onClose={() => setActiveRenameNode(null)} />
      )}
      {activeDeleteId && (
        <DeleteModal id={activeDeleteId} onClose={() => setActiveDeleteId(null)} />
      )}
    </div>
  );
}
