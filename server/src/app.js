import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import routes from './routes/index.js';
import globalErrorHandler from './middleware/errorHandler.js';
import ApiError from './utils/ApiError.js';

const createApp = () => {
  const app = express();

  const corsOrigin = process.env.CORS_ORIGIN || '*';
  app.use(cors({
    origin: corsOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  }));

  app.options('*', cors({
    origin: corsOrigin,
    credentials: true,
  }));

  app.use(express.json({ limit: '10kb' }));
  app.use(express.urlencoded({ extended: true, limit: '10kb' }));
  app.use(cookieParser());

  app.get('/', (_req, res) => {
    res.status(200).json({
      status: 'success',
      message: 'HomeEase Admin API is running',
      docs: 'POST /api/auth/login',
    });
  });

  app.use('/api', routes);

  app.all('*', (req, _res, next) => {
    next(new ApiError(404, `Cannot find ${req.originalUrl} on this server!`));
  });

  app.use(globalErrorHandler);

  return app;
};

export default createApp;
