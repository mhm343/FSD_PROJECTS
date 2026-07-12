const { getDB } = require('../config/db');

function listTasks(req, res) {
  const db = getDB();
  db.query('SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC', [req.userId], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
}

function createTask(req, res) {
  const { task, status } = req.body;
  if (!task) return res.status(400).json({ message: 'Task is required' });

  const db = getDB();
  db.query('INSERT INTO tasks (user_id, task, status) VALUES (?, ?, ?)',
    [req.userId, task, status || 0],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ id: result.insertId, user_id: req.userId, task, status: status || 0 });
    }
  );
}

function updateTask(req, res) {
  const { id } = req.params;
  const { task, status } = req.body;
  const db = getDB();
  db.query('UPDATE tasks SET task = ?, status = ? WHERE id = ? AND user_id = ?',
    [task, status, id, req.userId],
    (err) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ message: 'Updated' });
    }
  );
}

function deleteTask(req, res) {
  const { id } = req.params;
  const db = getDB();
  db.query('DELETE FROM tasks WHERE id = ? AND user_id = ?', [id, req.userId], (err) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json({ message: 'Deleted' });
  });
}

module.exports = { listTasks, createTask, updateTask, deleteTask };