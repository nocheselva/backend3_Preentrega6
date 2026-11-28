import mongoose from 'mongoose';
import { logger } from './logger.js';

export const getMongoUri = (overrideUri) => {
  if (overrideUri) return overrideUri;
  if (process.env.NODE_ENV === 'test') {
    return process.env.TEST_MONGODB_URI || process.env.MONGODB_URI_TEST || process.env.MONGODB_URI;
  }
  return process.env.MONGODB_URI;
};

export const connectDB = async (mongoUri) => {
  const uri = getMongoUri(mongoUri);
  try {
    await mongoose.connect(uri);
    logger.info(`Conexión a MongoDB establecida (${process.env.NODE_ENV || 'development'})`);
  } catch (error) {
    logger.fatal(`Error crítico al conectar con MongoDB: ${error.message}`);
    if (process.env.NODE_ENV !== 'test') {
      process.exit(1);
    }
    throw error;
  }
};