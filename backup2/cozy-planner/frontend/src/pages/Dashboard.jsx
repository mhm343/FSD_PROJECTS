import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar/Navbar.jsx';
import TodoList from '../components/Todo/TodoList.jsx';
import { listTasks } from '../services/taskService.js';

import '../styles/globals.css';
import './Page.css';
import './Dashboard.css';

export default function Dashboard() {
  const [taskCount, setTaskCount] = useState(0);
  const [timer, setTimer] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [timerMode, setTimerMode] = useState('pomodoro');

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const tasks = await listTasks();
      if (Array.isArray(tasks)) setTaskCount(tasks.length);
    } catch (e) {
      // ignore
    }
  };

  useEffect(() => {
    let interval;
    if (isRunning && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else if (timer === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, timer]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const resetTimer = () => {
    setIsRunning(false);
    if (timerMode === 'pomodoro') setTimer(25 * 60);
    else if (timerMode === 'short') setTimer(5 * 60);
    else setTimer(15 * 60);
  };

  const switchMode = (mode) => {
    setTimerMode(mode);
    setIsRunning(false);
    if (mode === 'pomodoro') setTimer(25 * 60);
    else if (mode === 'short') setTimer(5 * 60);
    else setTimer(15 * 60);
  };

  const hours = new Date().getHours();
  const greeting = hours < 12 ? 'Good morning' : hours < 18 ? 'Good afternoon' : 'Good evening';

  const quotes = [
    "🌱 Small steps lead to big changes.",
    "✨ Every day is a fresh start.",
    "🌸 Be kind to yourself.",
    "🌟 You are capable of amazing things.",
    "🌿 Progress, not perfection."
  ];
  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <main className="main-content">
      <Navbar />
      <div className="page">
        <h1>{greeting} 🌸</h1>
        <p className="quote">{quote}</p>

        <div className="hero">
          <div>
            <div className="todo-card">
              <h2>📋 Recent Tasks</h2>
              <p style={{ opacity: 0.7 }}>You have {taskCount} task{taskCount !== 1 ? 's' : ''} in your list.</p>
            </div>
            <TodoList />
          </div>
          <div>
            <div className="progress-card">
              <h2>📊 Progress</h2>
              <h1>{taskCount}</h1>
              <p>Total Tasks</p>
            </div>

            <div className="timer-card">
              <h2>⏱ Focus Timer</h2>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 12 }}>
                <button
                  onClick={() => switchMode('pomodoro')}
                  style={{ background: timerMode === 'pomodoro' ? '#ff8ba7' : '#f0e0e4', border: 'none', borderRadius: 8, padding: '6px 12px', cursor: 'pointer', fontSize: 12 }}
                >Pomodoro</button>
                <button
                  onClick={() => switchMode('short')}
                  style={{ background: timerMode === 'short' ? '#ff8ba7' : '#f0e0e4', border: 'none', borderRadius: 8, padding: '6px 12px', cursor: 'pointer', fontSize: 12 }}
                >Short Break</button>
                <button
                  onClick={() => switchMode('long')}
                  style={{ background: timerMode === 'long' ? '#ff8ba7' : '#f0e0e4', border: 'none', borderRadius: 8, padding: '6px 12px', cursor: 'pointer', fontSize: 12 }}
                >Long Break</button>
              </div>
              <h1>{formatTime(timer)}</h1>
              <button onClick={() => setIsRunning(!isRunning)}>
                {isRunning ? 'Pause' : 'Start'}
              </button>
              <button
                onClick={resetTimer}
                style={{ marginLeft: 8, background: '#ddd', color: '#333', border: 'none', borderRadius: 10, padding: '12px 20px', cursor: 'pointer' }}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}