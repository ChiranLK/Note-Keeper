import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import NoteCard from '../components/NoteCard';
import AddNoteModal from '../components/AddNoteModal';

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [activeTag, setActiveTag] = useState('All Notes');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const navigate = useNavigate();

  const fetchNotes = async () => {
    const token = localStorage.getItem('token');
    const res = await axios.get('/api/notes', {
      headers: { Authorization: `Bearer ${token}` },
    });
    setNotes(res.data);
  };

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login');
      return;
    }
    
    fetchNotes();
  }, [navigate]);

  useEffect(() => {
    document.body.style.overflow = showAddModal ? 'hidden' : 'auto';
  }, [showAddModal]);



  const uniqueTags = ['All Notes', ...new Set(notes.map(note => note.tag).filter(Boolean))];

  const filteredNotes = notes.filter(note => {
    const matchesTag = activeTag === 'All Notes' || note.tag === activeTag;
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <>
      <div className="main-dashboard-content pt-28 px-4"> 
  
        <div className="add-button-wrapper">
          <button
            onClick={() => setShowAddModal(true)}
            className="floating-add-button"
          >
            +
          </button>
        </div>
  
        {/* Add Note Modal */}
        <AddNoteModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          onNoteAdded={() => {
            fetchNotes();
            setShowAddModal(false);  // closes modal after add
          }}
        />
  
       {/* Tags Header */}
      <div className="notes-header mb-4 text-left pl-4">
        <h2 className="text-2xl font-bold text-gray-800">{activeTag}</h2>
      </div>

  
        {/* Notes Grid */}
        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onNoteDeleted={fetchNotes}
              onNoteUpdated={fetchNotes}
            />
          ))}
        </div>
      </div>
    </>
  );
} 