const { getDB } = require('../config/db');

function listMoods(req, res) {
  const db = getDB();
  db.query('SELECT * FROM moods WHERE user_id = ? ORDER BY log_date DESC', [req.userId], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
}

function createMood(req, res) {
  const { mood, note, log_date } = req.body;
  if (!mood) return res.status(400).json({ message: 'Mood is required' });

  const db = getDB();
  db.query('INSERT INTO moods (user_id, mood, note, log_date) VALUES (?, ?, ?, ?)',
    [req.userId, mood, note || '', log_date || new Date().toISOString().split('T')[0]],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ id: result.insertId, user_id: req.userId, mood, note: note || '' });
    }
  );
}

function updateMood(req, res) {
  const { id } = req.params;
  const { mood, note } = req.body;
  const db = getDB();
  db.query('UPDATE moods SET mood = ?, note = ? WHERE id = ? AND user_id = ?',
    [mood, note, id, req.userId],
    (err) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ message: 'Updated' });
    }
  );
}

function deleteMood(req, res) {
  const { id } = req.params;
  const db = getDB();
  db.query('DELETE FROM moods WHERE id = ? AND user_id = ?', [id, req.userId], (err) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json({ message: 'Deleted' });
  });
}

module.exports = { listMoods, createMood, updateMood, deleteMood };