import 'dotenv/config';
import express from 'express';
import { verifyBuffer } from '../verify/verify.js';

const app = express();
app.post('/v1/verify', express.raw({ type: '*/*', limit: 20e6 }), async (req, res) => {
  if (req.get('x-token') !== process.env.TOKEN) return res.sendStatus(401);
  const ext = String(req.query.ext || '').toLowerCase();
  if (!ext) return res.status(400).json({ error: 'missing ext' });

  const r = await verifyBuffer(req.body, ext);
  res.json({ ...r, checked_at: new Date().toISOString(),
             asset: { bytes: req.body.length } });
});

app.listen(process.env.PORT || 3000);
