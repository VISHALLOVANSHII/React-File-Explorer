import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { renameItem } from '../../redux/fileSlice';
import { validateName } from '../../utils/validation';
import './RenameModal.css';

export default function RenameModal({ node, onClose }) {
  const dispatch = useDispatch();
  const [name, setName] = useState(node ? node.name : '');
  const [error, setError] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    const targetError = validateName(name, []);
    if (targetError) {
      setError(targetError);
      return;
    }
    dispatch(renameItem({ id: node.id, newName: name }));
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Modify Object Tag</h3>
        <form onSubmit={handleSave}>
          <input 
            type="text" 
            value={name} 
            autoFocus
            onChange={(e) => { setName(e.target.value); setError(''); }} 
          />
          {error && <p className="error-msg">⚠️ {error}</p>}
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Discard</button>
            <button type="submit" className="btn-save">Apply Change</button>
          </div>
        </form>
      </div>
    </div>
  );
}
