import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';
const ENTRY_FILE = path.join(__dirname, 'index.html');

app.use('/assets/media', express.static(path.join(__dirname, 'assets', 'media')));

app.get('/', (_req, res) => {
  res.sendFile(ENTRY_FILE);
});

app.get('/index.html', (_req, res) => {
  res.sendFile(ENTRY_FILE);
});

app.get('/buse_surpriz_v3.html', (_req, res) => {
  res.sendFile(ENTRY_FILE);
});

app.use((req, res) => {
  if (req.method === 'GET') {
    return res.sendFile(ENTRY_FILE);
  }
  res.status(404).end();
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
