import { Router } from 'express';
import mongoose from 'mongoose';
import { CATEGORIES, LOCATIONS } from '../config/constants.js';
import { stats } from '../controllers/item.controller.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({
    status: connected ? 'ok' : 'degraded',
    database: connected ? 'connected' : 'disconnected',
  });
});

router.get('/meta', (req, res) => res.json({ categories: CATEGORIES, locations: LOCATIONS }));
router.get('/stats', requireAuth, stats);

export default router;
