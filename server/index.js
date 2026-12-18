require('dotenv').config();
const express = require('express');
const path = require('path');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, '..', 'client', 'dist')));

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  allowPublicKeyRetrieval: true,
  database: process.env.DB_NAME || 'portfolio',
  waitForConnections: true,
  connectionLimit: 5,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined
});

app.get('/api/projects', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, title, description, tech, github_url, live_url FROM projects ORDER BY sort_order, id'
    );
    res.json(rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Could not load projects.' });
  }
});

app.get('/api/skills', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT category, items FROM skills ORDER BY sort_order, id');
    res.json(rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Could not load skills.' });
  }
});

// Simple per-IP limit: 5 messages per hour
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 3600000);
  if (recent.length >= 5) return true;
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

app.post('/api/contact', async (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim();
  const message = String(req.body.message || '').trim();

  if (!name || !email || !message) return res.status(400).json({ error: 'Please fill in all fields.' });
  if (name.length > 100 || email.length > 150 || message.length > 2000)
    return res.status(400).json({ error: 'One of the fields is too long.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  if (limited(req.ip)) return res.status(429).json({ error: 'Too many messages. Please try again later.' });

  try {
    await pool.query('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)', [name, email, message]);
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Could not send your message. Please try again.' });
  }
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3000;
app.set('trust proxy', 1);
app.listen(PORT, () => console.log('Portfolio running on http://localhost:' + PORT));
