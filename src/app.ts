import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { errorHandler } from './core/middleware/error.middleware';
import { createApiRouter } from './composition';

// Note: routes will be imported and registered here from composition root
export const createApp = (): Application => {
  const app = express();

  // Middleware
  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Routes placeholder (to be injected)
  app.use('/api', createApiRouter());

  // Error handling
  app.use(errorHandler);

  return app;
};
