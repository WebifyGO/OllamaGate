require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const morgan  = require('morgan');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app     = express();
const PORT    = process.env.PORT       || 3005;
const TARGET  = process.env.OLLAMA_URL || 'http://localhost:11434';
const API_KEY = process.env.API_KEY?.trim();

app.use(cors());
app.use(morgan('combined'));

// Enabled only when API_KEY is set in .env. Accepts the key via either:
//   Authorization: Bearer <key>
//   X-Api-Key: <key>
if (API_KEY) {
  app.use((req, res, next) => {
    const provided =
      req.headers['x-api-key'] ||
      req.headers.authorization?.replace(/^Bearer\s+/i, '');

    if (provided !== API_KEY) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    next();
  });
}

app.use('/', createProxyMiddleware({
  target: TARGET,
  changeOrigin: true,
  // Pass streaming / chunked NDJSON responses through without buffering
  selfHandleResponse: false,
  on: {
    error: (_err, _req, res) => {
      res.status(502).json({ error: 'Ollama service unavailable' });
    },
  },
}));

app.listen(PORT, () => {
  console.log(`OpenSage proxy running on port ${PORT}`);
  console.log(`Forwarding all requests → ${TARGET}`);
  console.log(`API key guard: ${API_KEY ? 'enabled' : 'disabled'}`);
});
