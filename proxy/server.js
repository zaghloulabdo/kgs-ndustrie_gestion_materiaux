// Simple CORS proxy for server-side fetching of external pages
// Run with: node proxy/server.js

const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Fetch external URL and return raw HTML/text. Use server-side UA to avoid blocks
app.get('/api/fetch', async (req, res) => {
  try {
    const { url } = req.query;
    if (!url || typeof url !== 'string') {
      return res.status(400).json({ error: 'Missing url parameter' });
    }

    const response = await axios.get(url, {
      timeout: 15000,
      responseType: 'text',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'fr-FR,fr;q=0.9,en;q=0.8',
        Referer: 'https://www.google.com/',
      },
      // Follow redirects by default
      maxRedirects: 5,
      validateStatus: (status) => status >= 200 && status < 400,
    });

    res.type('text/html').send(response.data);
  } catch (error) {
    const status = error.response?.status || 500;
    res.status(status).json({ error: 'FETCH_FAILED', status, message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`CORS proxy running on http://localhost:${PORT}`);
});






