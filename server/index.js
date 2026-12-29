import express from 'express';
import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdirSync } from 'node:fs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const dataDirectory = path.resolve(process.env.DATA_DIR || path.join(root, 'instance'));
mkdirSync(dataDirectory, { recursive: true });

const database = new DatabaseSync(path.join(dataDirectory, 'portfolio.sqlite'));
database.exec('PRAGMA journal_mode = WAL');
database.exec(`
  CREATE TABLE IF NOT EXISTS contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL CHECK(length(name) BETWEEN 2 AND 100),
    email TEXT NOT NULL CHECK(length(email) BETWEEN 3 AND 254),
    subject TEXT NOT NULL CHECK(length(subject) BETWEEN 2 AND 160),
    message TEXT NOT NULL CHECK(length(message) BETWEEN 10 AND 5000),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '12kb' }));
app.use((request, response, next) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

const attempts = new Map();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const cleanText = (value) => typeof value === 'string' ? value.trim() : '';

app.post('/api/contact', (request, response) => {
  const now = Date.now();
  const client = request.ip;
  const recent = (attempts.get(client) || []).filter((time) => now - time < 10 * 60 * 1000);
  if (recent.length >= 5) {
    attempts.set(client, recent);
    return response.status(429).json({ error: 'Too many messages. Please try again later.' });
  }

  const name = cleanText(request.body?.name);
  const email = cleanText(request.body?.email);
  const subject = cleanText(request.body?.subject);
  const message = cleanText(request.body?.message);
  if (name.length < 2 || name.length > 100) return response.status(400).json({ error: 'Name must be between 2 and 100 characters.' });
  if (email.length > 254 || !emailPattern.test(email)) return response.status(400).json({ error: 'Enter a valid email address.' });
  if (subject.length < 2 || subject.length > 160) return response.status(400).json({ error: 'Subject must be between 2 and 160 characters.' });
  if (message.length < 10 || message.length > 5000) return response.status(400).json({ error: 'Message must be between 10 and 5000 characters.' });

  try {
    const result = database.prepare(
      'INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
    ).run(name, email, subject, message);
    recent.push(now);
    attempts.set(client, recent);
    return response.status(201).json({ id: Number(result.lastInsertRowid) });
  } catch (error) {
    console.error('Could not store contact message:', error);
    return response.status(500).json({ error: 'Your message could not be saved. Please email directly instead.' });
  }
});

app.use(express.static(path.join(root, 'dist')));
app.get('*', (request, response) => {
  response.sendFile(path.join(root, 'dist', 'index.html'), (error) => {
    if (error) response.status(404).send('Portfolio build not found. Run npm run build first.');
  });
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Portfolio server listening on http://localhost:${port}`));
