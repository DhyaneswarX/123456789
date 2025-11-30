const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Users
app.post('/api/users/signup', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
  try {
    const stmt = db.prepare('INSERT INTO users (email, password) VALUES (?, ?)');
    stmt.run(email, password);
    res.json({ message: 'User created' });
  } catch (e) {
    if (String(e.message).includes('UNIQUE')) return res.status(409).json({ error: 'Email already exists' });
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/users/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT id, email FROM users WHERE email = ? AND password = ?').get(email, password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  res.json({ user });
});

// Admins
app.post('/api/admins/signup', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });
  try {
    const stmt = db.prepare('INSERT INTO admins (username, password) VALUES (?, ?)');
    stmt.run(username, password);
    res.json({ message: 'Admin created' });
  } catch (e) {
    if (String(e.message).includes('UNIQUE')) return res.status(409).json({ error: 'Username already exists' });
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/admins/login', (req, res) => {
  const { username, password } = req.body;
  const admin = db.prepare('SELECT id, username FROM admins WHERE username = ? AND password = ?').get(username, password);
  if (!admin) return res.status(401).json({ error: 'Invalid credentials' });
  res.json({ admin });
});

// Achievements CRUD
app.get('/api/achievements', (req, res) => {
  const { search = '', category = '', status = '' } = req.query;
  let query = 'SELECT * FROM achievements WHERE 1=1';
  const params = [];
  if (search) { query += ' AND LOWER(title) LIKE ?'; params.push('%' + String(search).toLowerCase() + '%'); }
  if (category) { query += ' AND category = ?'; params.push(category); }
  if (status) { query += ' AND status = ?'; params.push(status); }
  const rows = db.prepare(query).all(...params);
  res.json(rows);
});

app.post('/api/achievements', (req, res) => {
  const { title, category, date, description = '', proof = '', status = 'Pending', student = 'Unknown', rollno = '', dept = '', year = '' } = req.body;
  if (!title || !category || !date) return res.status(400).json({ error: 'Title, category and date required' });
  const stmt = db.prepare(`INSERT INTO achievements (title, category, date, description, proof, status, student, rollno, dept, year)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  const info = stmt.run(title, category, date, description, proof, status, student, rollno, dept, year);
  const row = db.prepare('SELECT * FROM achievements WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(row);
});

app.put('/api/achievements/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!['Pending','Approved','Rejected'].includes(status)) return res.status(400).json({ error: 'Invalid status' });
  const stmt = db.prepare('UPDATE achievements SET status = ? WHERE id = ?');
  stmt.run(status, id);
  const row = db.prepare('SELECT * FROM achievements WHERE id = ?').get(id);
  res.json(row);
});

app.put('/api/achievements/:id/proof', (req, res) => {
  const { id } = req.params;
  const { proof } = req.body;
  const stmt = db.prepare('UPDATE achievements SET proof = ? WHERE id = ?');
  stmt.run(proof || '', id);
  const row = db.prepare('SELECT * FROM achievements WHERE id = ?').get(id);
  res.json(row);
});

// Events CRUD
app.get('/api/events', (req, res) => {
  const rows = db.prepare('SELECT * FROM events ORDER BY id DESC').all();
  res.json(rows);
});

app.post('/api/events', (req, res) => {
  const { title, category, datetime, venue, description, deadline } = req.body;
  if (!title || !category || !datetime || !venue || !description || !deadline) {
    return res.status(400).json({ error: 'All fields required' });
  }
  const info = db.prepare('INSERT INTO events (title, category, datetime, venue, description, deadline) VALUES (?, ?, ?, ?, ?, ?)')
    .run(title, category, datetime, venue, description, deadline);
  const row = db.prepare('SELECT * FROM events WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(row);
});

app.put('/api/events/:id', (req, res) => {
  const { id } = req.params;
  const { title, category, datetime, venue, description, deadline } = req.body;
  const stmt = db.prepare('UPDATE events SET title=?, category=?, datetime=?, venue=?, description=?, deadline=? WHERE id=?');
  stmt.run(title, category, datetime, venue, description, deadline, id);
  const row = db.prepare('SELECT * FROM events WHERE id = ?').get(id);
  res.json(row);
});

app.delete('/api/events/:id', (req, res) => {
  const { id } = req.params;
  db.prepare('DELETE FROM events WHERE id = ?').run(id);
  res.json({ deleted: true });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});