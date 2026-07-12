import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar/Navbar.jsx';
import { listMoods, createMood, deleteMood } from '../services/moodService.js';

import '../styles/globals.css';
import './Page.css';

const MOOD_OPTIONS = [
  { emoji: '😊', label: 'Happy', value: 'happy' },
  { emoji: '😌', label: 'Calm', value: 'calm' },
  { emoji: '😐', label: 'Neutral', value: 'neutral' },
  { emoji: '😢', label: 'Sad', value: 'sad' },
  { emoji: '😤', label: 'Stressed', value: 'stressed' },
  { emoji: '😴', label: 'Tired', value: 'tired' },
  { emoji: '🥰', label: 'Loved', value: 'loved' },
  { emoji: '🤗', label: 'Grateful', value: 'grateful' },
];

export default function MoodPage() {
  const [moods, setMoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMood, setSelectedMood] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const refresh = async () => {
    setLoading(true);
    try {
      const data = await listMoods();
      setMoods(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { refresh(); }, []);

  const handleSave = async () => {
    if (!selectedMood) return setError('Please select a mood');
    setError('');
    try {
      await createMood({ mood: selectedMood, note });
      setSelectedMood('');
      setNote('');
      await refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteMood(id);
      await refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  const getMoodInfo = (value) => MOOD_OPTIONS.find((m) => m.value === value);

  return (
    <main className="main-content">
      <Navbar />
      <div className="page">
        <h1>😊 Mood Tracker</h1>

        {error && <div className="todoError">{error}</div>}

        <div style={{
          background: 'white',
          borderRadius: 20,
          padding: 25,
          boxShadow: '0 5px 15px rgba(0,0,0,.08)',
          marginBottom: 30
        }}>
          <h2 style={{ color: '#6f4e37', marginBottom: 16 }}>How are you feeling?</h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 10,
            marginBottom: 16
          }}>
            {MOOD_OPTIONS.map((mood) => (
              <button
                key={mood.value}
                onClick={() => { setSelectedMood(mood.value); setError(''); }}
                style={{
                  padding: '14px 8px',
                  border: `2px solid ${selectedMood === mood.value ? '#ff8ba7' : '#f0e0e4'}`,
                  borderRadius: 16,
                  background: selectedMood === mood.value ? '#fff0f3' : 'white',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontSize: 14,
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: 28, marginBottom: 4 }}>{mood.emoji}</div>
                <div style={{ color: '#6f4e37', fontWeight: selectedMood === mood.value ? 600 : 400 }}>
                  {mood.label}
                </div>
              </button>
            ))}
          </div>

          <textarea
            style={{
              width: '100%',
              padding: '12px 16px',
              border: '1px solid #ddd',
              borderRadius: 12,
              minHeight: 80,
              fontSize: 14,
              resize: 'vertical',
              marginBottom: 12,
              boxSizing: 'border-box'
            }}
            placeholder="Add a note about your day..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <button className="todoButton" onClick={handleSave} disabled={!selectedMood}>
            Log Mood
          </button>
        </div>

        <div style={{
          background: 'white',
          borderRadius: 20,
          padding: 25,
          boxShadow: '0 5px 15px rgba(0,0,0,.08)'
        }}>
          <h2 style={{ color: '#6f4e37', marginBottom: 16 }}>Mood History</h2>
          {loading && <div className="todoLoading">Loading...</div>}
          {!loading && moods.length === 0 && <div className="todoEmpty">No mood logs yet.</div>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {moods.map((m) => {
              const info = getMoodInfo(m.mood);
              return (
                <div key={m.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 16px',
                  background: '#f8f9fa',
                  borderRadius: 12
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: 24 }}>{info?.emoji || '😐'}</span>
                    <div>
                      <strong style={{ color: '#6f4e37' }}>{info?.label || m.mood}</strong>
                      {m.note && <p style={{ fontSize: 13, opacity: 0.7, marginTop: 2 }}>{m.note}</p>}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 12, opacity: 0.5 }}>
                      {m.log_date ? m.log_date.split('T')[0] : ''}
                    </span>
                    <button
                      className="todoButton todoButtonSmall todoButtonGhost"
                      onClick={() => handleDelete(m.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}