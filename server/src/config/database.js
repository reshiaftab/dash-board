import mongoose from 'mongoose';
import 'colors';
import config from './config.js';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.mongo.uri, config.mongo.options);
    console.log(`\nMongoDB Connected: ${conn.connection.host}`.cyan.underline);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`.red.bold);
    process.exit(1);
  }
};

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected'.yellow);
});

mongoose.connection.on('reconnected', () => {
  console.log('MongoDB reconnected'.green);
});

export default connectDB;
