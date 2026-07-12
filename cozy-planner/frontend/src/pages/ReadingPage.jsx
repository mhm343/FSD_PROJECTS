import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar/Navbar.jsx';
import { listReadings, createReading, updateReading, deleteReading } from '../services/readingService.js';

import '../styles/globals.css';
import './Page.css';

export default function ReadingPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [pages, setPages] = useState('');
  const [status, setStatus] = useState('to-read');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const refresh = async () => {
    setLoading(true);
    try {
      const data = await listReadings();
      setBooks(Array.isArray(data) ? data : []);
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
      const payload = { title: title.trim(), author: author.trim(), pages: parseInt(pages) || 0, status };
      if (editingId) {
        await updateReading(editingId, payload);
      } else {
        await createReading(payload);
      }
      setTitle(''); setAuthor(''); setPages(''); setStatus('to-read'); setEditingId(null);
      await refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleEdit = (book) => {
    setEditingId(book.id);
    setTitle(book.title || '');
    setAuthor(book.author || '');
    setPages(book.pages ? String(book.pages) : '');
    setStatus(book.status || 'to-read');
  };

  const handleDelete = async (id) => {
    try {
      await deleteReading(id);
      if (editingId === id) { setEditingId(null); setTitle(''); setAuthor(''); setPages(''); setStatus('to-read'); }
      await refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  const updateStatus = async (book, newStatus) => {
    try {
      await updateReading(book.id, { ...book, status: newStatus });
      await refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  const statusColors = {
    'to-read': '#f0e0e4',
    'reading': '#fff3cd',
    'finished': '#d4edda'
  };

  return (
    <main className="main-content">
      <Navbar />
      <div className="page">
        <h1>📚 Reading List</h1>

        {error && <div className="todoError">{error}</div>}

        <div style={{ background: 'white', borderRadius: 20, padding: 25, boxShadow: '0 5px 15px rgba(0,0,0,.08)', marginBottom: 30 }}>
          <h2 style={{ color: '#6f4e37', marginBottom: 16 }}>{editingId ? 'Edit Book' : 'Add a Book'}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <input style={{ padding: '12px 16px', border: '1px solid #ddd', borderRadius: 12 }} placeholder="Book title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <input style={{ padding: '12px 16px', border: '1px solid #ddd', borderRadius: 12 }} placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
            <input style={{ padding: '12px 16px', border: '1px solid #ddd', borderRadius: 12, width: 120 }} type="number" placeholder="Pages" value={pages} onChange={(e) => setPages(e.target.value)} />
            <select style={{ padding: '12px 16px', border: '1px solid #ddd', borderRadius: 12, flex: 1 }} value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="to-read">📖 To Read</option>
              <option value="reading">📖 Reading</option>
              <option value="finished">✅ Finished</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="todoButton" onClick={handleSave}>{editingId ? 'Update' : 'Add Book'}</button>
            {editingId && (
              <button className="todoButton todoButtonGhost" onClick={() => { setEditingId(null); setTitle(''); setAuthor(''); setPages(''); setStatus('to-read'); }}>Cancel</button>
            )}
          </div>
        </div>

        {loading && <div className="todoLoading">Loading...</div>}
        {!loading && books.length === 0 && <div className="todoEmpty">No books in your list yet.</div>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {books.map((book) => (
            <div key={book.id} style={{
              background: 'white',
              borderRadius: 16,
              padding: 16,
              border: '1px solid #f0e0e4',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderLeft: `5px solid ${statusColors[book.status] || '#f0e0e4'}`
            }}>
              <div>
                <h3 style={{ color: '#6f4e37', marginBottom: 4 }}>{book.title}</h3>
                <p style={{ opacity: 0.7, fontSize: 14 }}>{book.author && `by ${book.author}`}{book.pages > 0 && ` • ${book.pages} pages`}</p>
                <span style={{
                  display: 'inline-block',
                  padding: '4px 10px',
                  borderRadius: 8,
                  fontSize: 12,
                  marginTop: 6,
                  background: statusColors[book.status] || '#f0e0e4'
                }}>
                  {book.status === 'to-read' && '📖 To Read'}
                  {book.status === 'reading' && '📖 Reading'}
                  {book.status === 'finished' && '✅ Finished'}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {book.status !== 'reading' && (
                  <button className="todoButton todoButtonSmall" style={{ background: '#fff3cd', color: '#856404' }} onClick={() => updateStatus(book, 'reading')}>Start Reading</button>
                )}
                {book.status !== 'finished' && (
                  <button className="todoButton todoButtonSmall" style={{ background: '#d4edda', color: '#155724' }} onClick={() => updateStatus(book, 'finished')}>Finish</button>
                )}
                <button className="todoButton todoButtonSmall" onClick={() => handleEdit(book)}>Edit</button>
                <button className="todoButton todoButtonSmall todoButtonGhost" onClick={() => handleDelete(book.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}