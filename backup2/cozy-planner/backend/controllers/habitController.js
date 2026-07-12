const { getDB } = require('../config/db');

function listHabits(req, res) {
  const db = getDB();
  db.query('SELECT * FROM habits WHERE user_id = ? ORDER BY created_at DESC', [req.userId], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
}

function createHabit(req, res) {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: 'Habit name is required' });

  const db = getDB();
  db.query('INSERT INTO habits (user_id, name) VALUES (?, ?)',
    [req.userId, name],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ id: result.insertId, user_id: req.userId, name, streak: 0, last_completed: null });
    }
  );
}

function updateHabit(req, res) {
  const { id } = req.params;
  const { name, streak, last_completed } = req.body;
  const db = getDB();
  db.query('UPDATE habits SET name = ?, streak = ?, last_completed = ? WHERE id = ? AND user_id = ?',
    [name, streak, last_completed, id, req.userId],
    (err) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ message: 'Updated' });
    }
  );
}

function deleteHabit(req, res) {
  const { id } = req.params;
  const db = getDB();
  db.query('DELETE FROM habits WHERE id = ? AND user_id = ?', [id, req.userId], (err) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json({ message: 'Deleted' });
  });
}

module.exports = { listHabits, createHabit, updateHabit, deleteHabit };