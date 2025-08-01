// src/components/AddNoteModal.js
import React from 'react';
import AddNoteForm from './AddNoteForm';
import './AddNoteModal.css'; // Add this file or paste styles into global CSS

export default function AddNoteModal({ isOpen, onClose, onNoteAdded }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <AddNoteForm onClose={onClose} onNoteAdded={onNoteAdded} />
      </div>
    </div>
  );
}

