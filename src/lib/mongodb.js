import { MongoClient } from 'mongodb';

const globalForMongo = globalThis;

export function isMongoConfigured() {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

export async function getDb() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error('MONGODB_URI is not configured in .env.local');
  }

  if (!globalForMongo._vmProjectsMongoPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    });
    globalForMongo._vmProjectsMongoPromise = client.connect();
  }

  const client = await globalForMongo._vmProjectsMongoPromise;
  const dbName = process.env.MONGODB_DB_NAME?.trim() || 'velloremedia';
  return client.db(dbName);
}
