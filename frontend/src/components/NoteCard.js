import React, { useState } from 'react';
import axios from 'axios';

export default function NoteCard({ note, onNoteDeleted }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const handleDelete = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/notes/${note._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      onNoteDeleted();
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`/api/notes/${note._id}`, { title, content }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEditing(false);
      onNoteDeleted();
    } catch (error) {
      console.error('Error updating note:', error);
    }
  };

  return (
    <div className="note-card">
      {editing ? (
        <>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ marginBottom: '1rem',width:'200px', height: '10px'  }}
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="form-input form-textarea"
            style={{ marginBottom: '1rem' }}
          />
          <div className="note-actions" style={{ gap: '0.75rem' }}>
            <button
              onClick={handleUpdate}
              className="button-submit"
              style={{ padding: '0.5rem 1rem' }}
            >
              💾 Save
            </button>
            <button
              onClick={() => setEditing(false)}
              className="button-cancel"
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#e5e7eb',
                color: '#111827',
                fontWeight: '500',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                transition: 'background-color 0.25s ease'
              }}
              onMouseOver={e => e.currentTarget.style.backgroundColor = '#d1d5db'}
              onMouseOut={e => e.currentTarget.style.backgroundColor = '#e5e7eb'}
            >
              ❌ Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          {note.isPinned && <div className="pin-icon">📌</div>}

          <h3 className="note-title">{note.title}</h3>
          <div className="note-date">{new Date(note.createdAt).toLocaleDateString()}</div>
          <p className="note-content">{note.content}</p>
          {note.tag && <span className="note-tag">#{note.tag}</span>}

          <div className="note-actions" style={{ gap: '0.75rem' }}>
            <button
              onClick={() => setEditing(true)}
              className="button-submit"
              style={{ padding: '0.5rem 1rem' }}
            >
              ✏️ Edit
            </button>
            <button
              onClick={handleDelete}
              className="button-cancel"
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#e5e7eb',
                color: '#111827',
                fontWeight: '500',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                transition: 'background-color 0.25s ease'
              }}
              onMouseOver={e => e.currentTarget.style.backgroundColor = '#d1d5db'}
              onMouseOut={e => e.currentTarget.style.backgroundColor = '#e5e7eb'}
            >
              🗑️ Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
