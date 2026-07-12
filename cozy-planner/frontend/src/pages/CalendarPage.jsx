import React from 'react';
import Navbar from '../components/Navbar/Navbar.jsx';

import '../styles/globals.css';
import './Page.css';

export default function CalendarPage() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const months = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const todayDate = today.getDate();

  return (
    <main className="main-content">
      <Navbar />
      <div className="page">
        <h1>📅 Calendar</h1>

        <div style={{
          background: 'white',
          borderRadius: 20,
          padding: 25,
          boxShadow: '0 5px 15px rgba(0,0,0,.08)',
          marginBottom: 30
        }}>
          <h2 style={{ color: '#6f4e37', marginBottom: 16, textAlign: 'center' }}>
            {months[month]} {year}
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: 4,
            textAlign: 'center'
          }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} style={{ fontWeight: 'bold', color: '#6f4e37', padding: 8, fontSize: 14 }}>
                {d}
              </div>
            ))}

            {days.map((day, i) => (
              <div key={i} style={{
                padding: 10,
                borderRadius: 12,
                background: day === todayDate ? '#ff8ba7' : day ? '#fff8f5' : 'transparent',
                color: day === todayDate ? 'white' : '#333',
                fontWeight: day === todayDate ? 'bold' : 'normal',
                fontSize: 14,
                minHeight: 50,
                cursor: day ? 'pointer' : 'default',
                transition: 'all 0.2s'
              }}>
                {day || ''}
              </div>
            ))}
          </div>
        </div>

        <div style={{
          background: 'white',
          borderRadius: 20,
          padding: 25,
          boxShadow: '0 5px 15px rgba(0,0,0,.08)'
        }}>
          <h2 style={{ color: '#6f4e37', marginBottom: 16 }}>📝 Today's Schedule</h2>
          <p style={{ opacity: 0.7 }}>
            {months[month]} {todayDate}, {year}
          </p>
          <p style={{ opacity: 0.5, marginTop: 12 }}>
            Your events and tasks for today will appear here.
          </p>
        </div>
      </div>
    </main>
  );
}