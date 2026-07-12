import { useState } from 'react';

import Dashboard from './pages/Dashboard';
import CalendarPage from './pages/CalendarPage';
import NotesPage from './pages/NotesPage';
import HabitPage from './pages/HabitPage';
import WaterPage from './pages/WaterPage';
import ReadingPage from './pages/ReadingPage';
import SettingsPage from './pages/Settings';

import Sidebar from './components/Sidebar/Sidebar';

export default function App() {
  const [route, setRoute] = useState('dashboard');

  const content = {
    dashboard: <Dashboard />,
    calendar: <CalendarPage />,
    notes: <NotesPage />,
    habits: <HabitPage />,
    water: <WaterPage />,
    reading: <ReadingPage />,
    settings: <SettingsPage />,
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