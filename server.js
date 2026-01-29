import express from 'express';
import cors from 'cors';
import { askAI } from './ollamaChat.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post('/chat', async (req, res) => {
  console.log('📩 Incoming request:', req.body);

  if (!req.body.message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    const reply = await askAI(req.body.message);
    res.json({ reply });
  } catch (err) {
    console.error('❌ ERROR:', err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
