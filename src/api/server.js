import 'dotenv/config';
import express from 'express';
import { verifyBuffer } from '../verify/verify.js';

const TOKEN = process.env.TOKEN;
if (!TOKEN) {
  console.error('TOKEN is not set');
  process.exit(1);
}

const app = express();
app.post('/v1/verify', express.raw({ type: '*/*', limit: 20e6 }), async (req, res) => {
  if (req.get('x-token') !== TOKEN) return res.sendStatus(401);
  const ext = String(req.query.ext || '').toLowerCase();
  if (!ext) return res.status(400).json({ error: 'missing ext' });

  let result;
  try {
    result = await verifyBuffer(req.body, ext);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
  res.json({ ...result, checked_at: new Date().toISOString(), asset: { bytes: req.body.length } });
});

app.listen(process.env.PORT || 3000);