import React from 'react';
import Navbar from '../components/Navbar/Navbar.jsx';

import '../styles/globals.css';
import './Page.css';

export default function SettingsPage() {
  return (
    <main className="main-content">
      <Navbar />
      <div className="page">
        <h1>⚙ Settings</h1>

        <div style={{
          background: 'white',
          borderRadius: 20,
          padding: 25,
          boxShadow: '0 5px 15px rgba(0,0,0,.08)',
          marginBottom: 30
        }}>
          <h2 style={{ color: '#6f4e37', marginBottom: 20 }}>👤 Profile</h2>
          <p style={{ opacity: 0.7 }}>You are using the Cozy Planner without login.</p>
        </div>

        <div style={{
          background: 'white',
          borderRadius: 20,
          padding: 25,
          boxShadow: '0 5px 15px rgba(0,0,0,.08)',
          marginBottom: 30
        }}>
          <h2 style={{ color: '#6f4e37', marginBottom: 20 }}>🎨 Theme</h2>
          <p style={{ opacity: 0.7, marginBottom: 16 }}>
            Current theme: <strong>Cozy Pink</strong> 🌸
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {['#ff8ba7', '#a8e6a3', '#ffd3b6', '#dcedc1', '#b5e7a0'].map((color) => (
              <div key={color} style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: color,
                cursor: 'pointer',
                border: color === '#ff8ba7' ? '3px solid #333' : '3px solid transparent'
              }} />
            ))}
          </div>
        </div>

        <div style={{
          background: 'white',
          borderRadius: 20,
          padding: 25,
          boxShadow: '0 5px 15px rgba(0,0,0,.08)'
        }}>
          <h2 style={{ color: '#6f4e37', marginBottom: 20 }}>ℹ About</h2>
          <p style={{ opacity: 0.7 }}>
            Cozy Planner v1.0 - Your personal productivity companion 🌸
          </p>
        </div>
      </div>
    </main>
  );
}