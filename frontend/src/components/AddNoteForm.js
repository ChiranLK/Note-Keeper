import React, { useState } from 'react';
import axios from 'axios';

export default function AddNoteForm({ onNoteAdded, onClose }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tag, setTag] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/notes', {
        title,
        content,
        tag,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTitle('');
      setContent('');
      setTag('');

      if (onNoteAdded) onNoteAdded();
      if (onClose) onClose();
    } catch (err) {
      console.error('Error adding note:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div>
        <label style={{ display: 'block', fontWeight: '600', color: '#2c3e50', marginBottom: '0.5rem' }}>Title</label>
        <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
               className="form-input small-input"
              required
            />

      </div>

      <div>
        <label style={{ display: 'block', fontWeight: '600', color: '#2c3e50', marginBottom: '0.5rem' }}>Content</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="form-textarea"
          rows={4}
          required
        />
      </div>

      <div>
        <label style={{ display: 'block', fontWeight: '600', color: '#2c3e50', marginBottom: '0.5rem' }}>Tag (optional)</label>
        <input
          type="text"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          className="form-input small-input"
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
        <button
          type="button"
          onClick={onClose}
          className="button-cancel"
          style={{
            padding: '0.75rem 1.5rem',
            borderRadius: '8px',
            backgroundColor: '#e5e7eb',
            border: 'none',
            cursor: 'pointer',
            color: '#111827',
            fontWeight: '500',
            fontSize: '1rem',
            transition: 'background-color 0.25s ease'
          }}
          onMouseOver={e => e.currentTarget.style.backgroundColor = '#d1d5db'}
          onMouseOut={e => e.currentTarget.style.backgroundColor = '#e5e7eb'}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="button-submit"
          style={{
            padding: '0.75rem 1.5rem',
            borderRadius: '8px',
            backgroundColor: '#2563eb',
            border: 'none',
            cursor: 'pointer',
            color: '#fff',
            fontWeight: '500',
            fontSize: '1rem',
            transition: 'background-color 0.25s ease'
          }}
          onMouseOver={e => e.currentTarget.style.backgroundColor = '#1d4ed8'}
          onMouseOut={e => e.currentTarget.style.backgroundColor = '#2563eb'}
        >
          Add Note
        </button>
      </div>
    </form>
  );
}
