import app from './app';
import { config } from './config';
import { initializeDatabase } from './modules/auth/auth.service';

async function start() {
  await initializeDatabase();
  console.log('Database initialized');

  app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
