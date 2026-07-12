const { getDB } = require('../config/db');

function listReadings(req, res) {
  const db = getDB();
  db.query('SELECT * FROM readings WHERE user_id = ? ORDER BY created_at DESC', [req.userId], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
}

function createReading(req, res) {
  const { title, author, pages, status } = req.body;
  if (!title) return res.status(400).json({ message: 'Title is required' });

  const db = getDB();
  db.query('INSERT INTO readings (user_id, title, author, pages, status) VALUES (?, ?, ?, ?, ?)',
    [req.userId, title, author || '', pages || 0, status || 'to-read'],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ id: result.insertId, user_id: req.userId, title, author: author || '', pages: pages || 0, status: status || 'to-read' });
    }
  );
}

function updateReading(req, res) {
  const { id } = req.params;
  const { title, author, pages, status } = req.body;
  const db = getDB();
  db.query('UPDATE readings SET title = ?, author = ?, pages = ?, status = ? WHERE id = ? AND user_id = ?',
    [title, author, pages, status, id, req.userId],
    (err) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ message: 'Updated' });
    }
  );
}

function deleteReading(req, res) {
  const { id } = req.params;
  const db = getDB();
  db.query('DELETE FROM readings WHERE id = ? AND user_id = ?', [id, req.userId], (err) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json({ message: 'Deleted' });
  });
}

module.exports = { listReadings, createReading, updateReading, deleteReading };