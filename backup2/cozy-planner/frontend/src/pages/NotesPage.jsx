import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar/Navbar.jsx';
import { listNotes, createNote, updateNote, deleteNote } from '../services/noteService.js';

import '../styles/globals.css';
import './Page.css';

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const refresh = async () => {
    setLoading(true);
    try {
      const data = await listNotes();
      setNotes(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { refresh(); }, []);

  const handleSave = async () => {
    if (!title.trim()) return setError('Title is required');
    setError('');
    try {
      if (editingId) {
        await updateNote(editingId, { title, content });
      } else {
        await createNote({ title, content });
      }
      setTitle('');
      setContent('');
      setEditingId(null);
      await refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title || '');
    setContent(note.content || '');
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      if (editingId === id) { setEditingId(null); setTitle(''); setContent(''); }
      await refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <main className="main-content">
      <Navbar />
      <div className="page">
        <h1>📖 Notes</h1>

        {error && <div className="todoError">{error}</div>}

        <div style={{ background: 'white', borderRadius: 20, padding: 25, boxShadow: '0 5px 15px rgba(0,0,0,.08)', marginBottom: 30 }}>
          <h2 style={{ color: '#6f4e37', marginBottom: 16 }}>{editingId ? 'Edit Note' : 'New Note'}</h2>
          <input
            style={{ width: '100%', padding: '12px 16px', border: '1px solid #ddd', borderRadius: 12, marginBottom: 12, fontSize: 16 }}
            placeholder="Note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            style={{ width: '100%', padding: '12px 16px', border: '1px solid #ddd', borderRadius: 12, minHeight: 120, fontSize: 14, resize: 'vertical' }}
            placeholder="Write your note..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
            <button className="todoButton" onClick={handleSave}>
              {editingId ? 'Update' : 'Save'}
            </button>
            {editingId && (
              <button className="todoButton todoButtonGhost" onClick={() => { setEditingId(null); setTitle(''); setContent(''); }}>
                Cancel
              </button>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {loading && <div className="todoLoading">Loading...</div>}
          {!loading && notes.length === 0 && <div className="todoEmpty">No notes yet.</div>}
          {notes.map((note) => (
            <div key={note.id} style={{ background: 'white', borderRadius: 16, padding: 20, border: '1px solid #f0e0e4' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ color: '#6f4e37', marginBottom: 8 }}>{note.title || 'Untitled'}</h3>
                  <p style={{ whiteSpace: 'pre-wrap', opacity: 0.8, lineHeight: 1.6 }}>{note.content}</p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  <button className="todoButton todoButtonSmall" onClick={() => handleEdit(note)}>Edit</button>
                  <button className="todoButton todoButtonSmall todoButtonGhost" onClick={() => handleDelete(note.id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}