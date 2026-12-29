import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

let server;
let dataDirectory;
let baseUrl;

before(async () => {
  dataDirectory = mkdtempSync(path.join(os.tmpdir(), 'portfolio-test-'));
  const port = 43127 + Math.floor(Math.random() * 1000);
  baseUrl = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, ['server/index.js'], {
    cwd: process.cwd(),
    env: { ...process.env, PORT: String(port), DATA_DIR: dataDirectory },
    stdio: 'ignore',
  });
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch(`${baseUrl}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
      if (response.status === 400) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw new Error('Contact server did not start');
});

after(async () => {
  if (server?.pid) {
    server.kill();
    await new Promise((resolve) => server.once('exit', resolve));
  }
  if (dataDirectory) rmSync(dataDirectory, { recursive: true, force: true });
});

test('rejects invalid contact data with a useful validation response', async () => {
  const response = await fetch(`${baseUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'F', email: 'not-an-email', subject: '', message: 'short' }),
  });
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /Name/);
});

test('stores valid contact messages and returns a receipt id', async () => {
  const response = await fetch(`${baseUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Test Sender', email: 'sender@example.com', subject: 'Portfolio question', message: 'Hello, I would like to discuss an opportunity.' }),
  });
  assert.equal(response.status, 201);
  assert.equal(typeof (await response.json()).id, 'number');
});
