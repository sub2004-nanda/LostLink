import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import authRoutes from './routes/auth.routes.js';
import claimRoutes from './routes/claim.routes.js';
import itemRoutes from './routes/item.routes.js';
import metaRoutes from './routes/meta.routes.js';

const app = express();

app.use(cors({ origin: env.clientUrl }));
app.use(express.json({ limit: '100kb' }));

app.use('/api', metaRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/claims', claimRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
