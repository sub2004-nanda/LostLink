import app from './app.js';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';

try {
  await connectDB();
  app.listen(env.port, (error) => {
    if (error) {
      console.error('Startup failed:', error.message);
      process.exit(1);
    }
    console.log(`API running on http://localhost:${env.port}`);
  });
} catch (error) {
  console.error('Startup failed:', error.message);
  process.exit(1);
}
