// server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

// Get all transactions
app.get('/api/transactions', (req, res) => {
  db.all('SELECT * FROM transactions ORDER BY date DESC, id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Create transaction
app.post('/api/transactions', (req, res) => {
  const { type, amount, category, description, date } = req.body;
  if (!type || !amount || !date) return res.status(400).json({ error: 'Missing fields' });
  const sql = `INSERT INTO transactions (type, amount, category, description, date) VALUES (?,?,?,?,?)`;
  db.run(sql, [type, amount, category || null, description || null, date], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    db.get('SELECT * FROM transactions WHERE id = ?', [this.lastID], (e, row) => {
      if (e) return res.status(500).json({ error: e.message });
      res.status(201).json(row);
    });
  });
});

// Delete transaction
app.delete('/api/transactions/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM transactions WHERE id = ?', [id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

// Update transaction (optional)
app.put('/api/transactions/:id', (req, res) => {
  const id = req.params.id;
  const { type, amount, category, description, date } = req.body;
  const sql = `UPDATE transactions SET type=?, amount=?, category=?, description=?, date=? WHERE id=?`;
  db.run(sql, [type, amount, category, description, date, id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    db.get('SELECT * FROM transactions WHERE id = ?', [id], (e, row) => {
      if (e) return res.status(500).json({ error: e.message });
      res.json(row);
    });
  });
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
