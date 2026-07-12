import { useState, useEffect, useCallback } from 'react';

import Dashboard from './pages/Dashboard';
import CalendarPage from './pages/CalendarPage';
import NotesPage from './pages/NotesPage';
import HabitPage from './pages/HabitPage';
import WaterPage from './pages/WaterPage';
import ReadingPage from './pages/ReadingPage';
import MoodPage from './pages/MoodPage';
import SettingsPage from './pages/Settings';
import AuthPage from './pages/AuthPage';

import Sidebar from './components/Sidebar/Sidebar';
import { getToken, getUser, clearAuth } from './services/api';

export default function App() {
  const [route, setRoute] = useState('dashboard');
  const [user, setUser] = useState(getUser());
  const [authenticated, setAuthenticated] = useState(!!getToken());

  // Listen for 401 unauthorized events from api.js
  const handleUnauthorized = useCallback(() => {
    setAuthenticated(false);
    setUser(null);
  }, []);

  useEffect(() => {
    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, [handleUnauthorized]);

  const handleAuth = (userData) => {
    setUser(userData);
    setAuthenticated(true);
    setRoute('dashboard');
  };

  const handleLogout = () => {
    clearAuth();
    setAuthenticated(false);
    setUser(null);
  };

  if (!authenticated) {
    return <AuthPage onAuth={handleAuth} />;
  }

  const content = {
    dashboard: <Dashboard />,
    calendar: <CalendarPage />,
    notes: <NotesPage />,
    habits: <HabitPage />,
    water: <WaterPage />,
    reading: <ReadingPage />,
    mood: <MoodPage />,
    settings: <SettingsPage user={user} onLogout={handleLogout} />,
  }[route];

  return (
    <div className="appRoot">
      <div className="sidebarSlot">
        <Sidebar onNavigate={setRoute} currentRoute={route} />
      </div>
      <div className="contentSlot">{content}</div>
    </div>
  );
}