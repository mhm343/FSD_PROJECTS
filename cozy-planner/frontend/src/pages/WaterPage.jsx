import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar/Navbar.jsx';
import { listWater, createWater, updateWater } from '../services/waterService.js';

import '../styles/globals.css';
import './Page.css';

export default function WaterPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [todayCups, setTodayCups] = useState(0);
  const [error, setError] = useState('');
  const GOAL = 8;

  const refresh = async () => {
    setLoading(true);
    try {
      const data = await listWater();
      const arr = Array.isArray(data) ? data : [];
      setLogs(arr);
      const today = new Date().toISOString().split('T')[0];
      const todayLog = arr.find(l => {
        const d = l.log_date ? l.log_date.split('T')[0] : '';
        return d === today;
      });
      setTodayCups(todayLog ? todayLog.cups : 0);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { refresh(); }, []);

  const addCup = async () => {
    if (todayCups >= 20) return;
    setError('');
    try {
      const today = new Date().toISOString().split('T')[0];
      const existingLog = logs.find(l => {
        const d = l.log_date ? l.log_date.split('T')[0] : '';
        return d === today;
      });

      if (existingLog) {
        await updateWater(existingLog.id, { cups: todayCups + 1 });
      } else {
        await createWater({ cups: 1, log_date: today });
      }
      await refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  const progressPercent = Math.min((todayCups / GOAL) * 100, 100);

  return (
    <main className="main-content">
      <Navbar />
      <div className="page">
        <h1>💧 Water Tracker</h1>

        {error && <div className="todoError">{error}</div>}

        <div style={{
          background: 'white',
          borderRadius: 20,
          padding: 30,
          boxShadow: '0 5px 15px rgba(0,0,0,.08)',
          textAlign: 'center',
          marginBottom: 30
        }}>
          <h2 style={{ color: '#6f4e37', marginBottom: 20 }}>Today's Water Intake</h2>

          <div style={{
            width: 200,
            height: 200,
            borderRadius: '50%',
            border: '8px solid #e0f0ff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            position: 'relative',
            background: `conic-gradient(#4fc3f7 ${progressPercent}%, #e0f0ff ${progressPercent}%)`
          }}>
            <div style={{
              width: 170,
              height: 170,
              borderRadius: '50%',
              background: 'white',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: 40, fontWeight: 'bold', color: '#4fc3f7' }}>{todayCups}</span>
              <span style={{ fontSize: 14, opacity: 0.7 }}>of {GOAL} cups</span>
            </div>
          </div>

          <button
            className="todoButton"
            style={{ fontSize: 18, padding: '14px 40px' }}
            onClick={addCup}
            disabled={todayCups >= 20}
          >
            + Add Cup 💧
          </button>

          <p style={{ marginTop: 12, opacity: 0.7 }}>
            {todayCups >= GOAL ? '🎉 Great job! You hit your goal!' : `${GOAL - todayCups} more cups to go!`}
          </p>
        </div>

        <div style={{ background: 'white', borderRadius: 20, padding: 25, boxShadow: '0 5px 15px rgba(0,0,0,.08)' }}>
          <h2 style={{ color: '#6f4e37', marginBottom: 16 }}>Recent Logs</h2>
          {loading && <div className="todoLoading">Loading...</div>}
          {!loading && logs.length === 0 && <div className="todoEmpty">No water logs yet.</div>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {logs.slice(0, 10).map((log) => (
              <div key={log.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '10px 16px',
                background: '#f8f9fa',
                borderRadius: 10
              }}>
                <span>{log.log_date ? log.log_date.split('T')[0] : 'Unknown date'}</span>
                <span style={{ fontWeight: 600, color: '#4fc3f7' }}>{log.cups} cups</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}