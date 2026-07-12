import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar/Navbar.jsx';
import { listHabits, createHabit, updateHabit, deleteHabit } from '../services/habitService.js';

import '../styles/globals.css';
import './Page.css';

export default function HabitPage() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const refresh = async () => {
    setLoading(true);
    try {
      const data = await listHabits();
      setHabits(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { refresh(); }, []);

  const handleAdd = async () => {
    if (!name.trim()) return;
    setError('');
    try {
      await createHabit({ name: name.trim() });
      setName('');
      await refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleComplete = async (habit) => {
    const today = new Date().toISOString().split('T')[0];
    const lastDate = habit.last_completed ? habit.last_completed.split('T')[0] : null;
    let streak = habit.streak || 0;

    if (lastDate === today) {
      return; // already completed today
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    streak = lastDate === yesterdayStr ? streak + 1 : 1;

    try {
      await updateHabit(habit.id, { name: habit.name, streak, last_completed: today });
      await refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteHabit(id);
      await refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <main className="main-content">
      <Navbar />
      <div className="page">
        <h1>🌿 Habit Tracker</h1>

        {error && <div className="todoError">{error}</div>}

        <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
          <input
            style={{ flex: 1, padding: '12px 16px', border: '1px solid #ddd', borderRadius: 12, fontSize: 15 }}
            placeholder="New habit name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleAdd(); }}
          />
          <button className="todoButton" onClick={handleAdd}>Add Habit</button>
        </div>

        {loading && <div className="todoLoading">Loading...</div>}
        {!loading && habits.length === 0 && <div className="todoEmpty">No habits yet. Add one above!</div>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {habits.map((habit) => {
            const today = new Date().toISOString().split('T')[0];
            const lastDate = habit.last_completed ? habit.last_completed.split('T')[0] : null;
            const doneToday = lastDate === today;

            return (
              <div key={habit.id} style={{
                background: 'white',
                borderRadius: 16,
                padding: '18px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: `2px solid ${doneToday ? '#a8e6a3' : '#f0e0e4'}`,
                transition: 'all 0.3s'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ fontSize: 24 }}>{doneToday ? '✅' : '⭕'}</span>
                  <div>
                    <h3 style={{ color: '#6f4e37', marginBottom: 4 }}>{habit.name}</h3>
                    <span style={{ fontSize: 13, opacity: 0.7 }}>
                      🔥 {habit.streak || 0} day streak
                      {doneToday && ' • Completed today!'}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className="todoButton todoButtonSmall"
                    style={{ background: doneToday ? '#a8e6a3' : '#ff8ba7' }}
                    onClick={() => handleComplete(habit)}
                    disabled={doneToday}
                  >
                    {doneToday ? 'Done' : 'Complete'}
                  </button>
                  <button className="todoButton todoButtonSmall todoButtonGhost" onClick={() => handleDelete(habit.id)}>
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}