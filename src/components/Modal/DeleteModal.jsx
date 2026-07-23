import React from "react";
import { useDispatch } from "react-redux";
import { deleteItem } from "../../redux/fileSlice";
import "./DeleteModal.css";

export default function DeleteModal({ id, onClose }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteItem(id));
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Purge Structural Node</h3>
        <p className="warn-text">
          Are you sure you want to completely erase this runtime element
          context? This operation is permanent.
        </p>
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>
            Abort
          </button>
          <button className="btn-danger" onClick={handleDelete}>
            Confirm Delete
          </button>
        </div>
      </div>
    </div>
  );
}
