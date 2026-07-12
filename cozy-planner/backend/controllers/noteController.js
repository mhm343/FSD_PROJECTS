const { getDB } = require('../config/db');

function listNotes(req, res) {
  const db = getDB();
  db.query('SELECT * FROM notes WHERE user_id = ? ORDER BY updated_at DESC', [req.userId], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
}

function createNote(req, res) {
  const { title, content } = req.body;
  const db = getDB();
  db.query('INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)',
    [req.userId, title || '', content || ''],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ id: result.insertId, user_id: req.userId, title: title || '', content: content || '' });
    }
  );
}

function updateNote(req, res) {
  const { id } = req.params;
  const { title, content } = req.body;
  const db = getDB();
  db.query('UPDATE notes SET title = ?, content = ? WHERE id = ? AND user_id = ?',
    [title, content, id, req.userId],
    (err) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ message: 'Updated' });
    }
  );
}

function deleteNote(req, res) {
  const { id } = req.params;
  const db = getDB();
  db.query('DELETE FROM notes WHERE id = ? AND user_id = ?', [id, req.userId], (err) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json({ message: 'Deleted' });
  });
}

module.exports = { listNotes, createNote, updateNote, deleteNote };