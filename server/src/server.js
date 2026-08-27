import 'colors';
import createApp from './app.js';
import connectDB from './config/database.js';
import config from './config/config.js';

let dbConnected = false;

const startServer = async () => {
  const app = createApp();

  app.use((req, res, next) => {
    if (!dbConnected && req.path.startsWith('/api')) {
      return res.status(503).json({
        status: 'error',
        message: 'Database connection not ready. Please try again in a moment.',
      });
    }
    next();
  });

  const server = app.listen(config.port, () => {
    console.log(`\n🚀 Server is running on port ${config.port}`.green.bold);
    console.log(`📡 Environment: ${config.env}`.yellow);
    console.log(`🔗 API Base: http://localhost:${config.port}/api`.cyan);
    console.log(`🔐 Login: POST http://localhost:${config.port}/api/auth/login`.cyan);
    console.log(`ℹ️  Waiting for database connection...`.yellow);
  });

  connectDB()
    .then(() => {
      dbConnected = true;
      console.log('✅ Database connected — API is fully operational'.green.bold);
    })
    .catch((err) => {
      console.error(`⚠️  Database connection failed: ${err.message}`.red.bold);
      console.error('Server is still running on port ' + config.port + ' but DB-dependent endpoints will return 503.'.yellow);
    });

  const exitHandler = (signal) => {
    console.log(`\n${signal} received. Shutting down gracefully...`.yellow.bold);
    server.close(() => {
      console.log('Process terminated!'.red);
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => exitHandler('SIGTERM'));
  process.on('SIGINT', () => exitHandler('SIGINT'));

  process.on('uncaughtException', (err) => {
    console.error('UNCAUGHT EXCEPTION! 💥 Shutting down...'.red.bold);
    console.error(err.name, err.message);
    process.exit(1);
  });

  process.on('unhandledRejection', (err) => {
    console.error('UNHANDLED REJECTION! 💥'.red.bold);
    console.error(err.name, err.message);
  });
};

startServer();
