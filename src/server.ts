import { createApp } from './app';
import { config } from './core/config/env';
import { logger } from './shared/logger';

const startServer = async () => {
  try {
    const app = createApp();

    app.listen(config.port, () => {
      logger.info(`Server is running on port ${config.port} in ${config.env} mode`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
