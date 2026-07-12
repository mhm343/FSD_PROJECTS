import "./Sidebar.css";

const items = [
  { key: 'dashboard', label: '🏠 Dashboard' },
  { key: 'calendar', label: '📅 Calendar' },
  { key: 'notes', label: '📖 Notes' },
  { key: 'habits', label: '🌿 Habit Tracker' },
  { key: 'water', label: '💧 Water Tracker' },
  { key: 'reading', label: '📚 Reading List' },
  { key: 'mood', label: '😊 Mood Tracker' },
  { key: 'settings', label: '⚙ Settings' },
];

export default function Sidebar({ onNavigate, currentRoute }) {
  return (
    <div className="sidebar">
      <h2>🌸 My Cozy Planner</h2>
      <ul>
        {items.map((it) => (
          <li
            key={it.key}
            role="button"
            tabIndex={0}
            className={currentRoute === it.key ? 'active' : ''}
            onClick={() => onNavigate?.(it.key)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onNavigate?.(it.key);
            }}
          >
            {it.label}
          </li>
        ))}
      </ul>
    </div>
  );
}