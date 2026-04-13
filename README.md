# OllamaGate

A lightweight Node.js proxy that puts a secure layer between your local Ollama instance and the outside world - with API key auth, streaming support, and zero bloat.

---

## Why OllamaGate?

Ollama wasn't designed to be internet-facing. OllamaGate fixes that:

| Problem | Solution |
|---|---|
| Ollama exposed directly to the internet | Proxied behind OllamaGate |
| No authentication layer | API key validation (Bearer or X-Api-Key) |
| Streaming responses break in proxies | Native NDJSON streaming support |
| Complex setup | Single Node.js file, one `.env` config |

---

## Quick Start

```bash
git clone https://github.com/YOUR_USERNAME/ollamagate.git
cd ollamagate
npm install
```

Create a `.env` file:

```env
PORT=3005
OLLAMA_URL=http://localhost:11434
API_KEY=your_secret_key
```

Run:

```bash
node index.js
```

---

## Authentication

OllamaGate accepts API keys via either header:

```http
Authorization: Bearer your_secret_key
```
```http
X-Api-Key: your_secret_key
```

---

## Example Request

```bash
curl http://your-server:3005/api/generate \
  -H "Authorization: Bearer your_secret_key" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "llama3",
    "prompt": "Hello"
  }'
```

---

## Use Cases

- **Remote access** - Use your local models from anywhere, safely
- **App integration** - Connect agents, tools, or services to Ollama
- **Internal AI APIs** - Build team-facing endpoints on top of local models
- **Multi-project gateway** - One proxy, many consumers

---

## Security Notes

> **Always enable API key auth in production.**

- Run OllamaGate behind HTTPS using a reverse proxy (Nginx, Caddy)
- Add rate limiting if the endpoint is publicly accessible
- Restrict network access to OllamaGate's port where possible

---

## Roadmap

- [ ] Rate limiting
- [ ] IP whitelisting
- [ ] Request logging dashboard
- [ ] Multi-model routing
- [ ] Admin panel

---

## License

MIT