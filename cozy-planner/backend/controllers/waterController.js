const { getDB } = require('../config/db');

function listWater(req, res) {
  const db = getDB();
  db.query('SELECT * FROM water_logs WHERE user_id = ? ORDER BY log_date DESC', [req.userId], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
}

function createWater(req, res) {
  const { cups, log_date } = req.body;
  const db = getDB();
  db.query('INSERT INTO water_logs (user_id, cups, log_date) VALUES (?, ?, ?)',
    [req.userId, cups || 0, log_date || new Date().toISOString().split('T')[0]],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ id: result.insertId, user_id: req.userId, cups: cups || 0 });
    }
  );
}

function updateWater(req, res) {
  const { id } = req.params;
  const { cups } = req.body;
  const db = getDB();
  db.query('UPDATE water_logs SET cups = ? WHERE id = ? AND user_id = ?',
    [cups, id, req.userId],
    (err) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ message: 'Updated' });
    }
  );
}

function deleteWater(req, res) {
  const { id } = req.params;
  const db = getDB();
  db.query('DELETE FROM water_logs WHERE id = ? AND user_id = ?', [id, req.userId], (err) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json({ message: 'Deleted' });
  });
}

module.exports = { listWater, createWater, updateWater, deleteWater };