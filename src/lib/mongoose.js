import mongoose from 'mongoose';

const globalForMongoose = globalThis;

export function isMongoConfigured() {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

export async function connectMongoose() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error('MONGODB_URI is not configured in .env.local');
  }

  if (globalForMongoose._vmMongooseConn) {
    return globalForMongoose._vmMongooseConn;
  }

  if (!globalForMongoose._vmMongoosePromise) {
    const dbName = process.env.MONGODB_DB_NAME?.trim() || 'velloremedia';
    globalForMongoose._vmMongoosePromise = mongoose
      .connect(uri, {
        dbName,
        bufferCommands: false,
        maxPoolSize: 10,
      })
      .then((m) => m);
  }

  globalForMongoose._vmMongooseConn = await globalForMongoose._vmMongoosePromise;
  return globalForMongoose._vmMongooseConn;
}
