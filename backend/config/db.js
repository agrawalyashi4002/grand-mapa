const mongoose = require('mongoose');

// Helper to sanitize MongoDB URIs and strip passwords from error logs
const redactCredentials = (str) => {
  if (typeof str !== 'string') return String(str);
  return str.replace(/mongodb(\+srv)?:\/\/[^:]+:[^@]+@/gi, 'mongodb$1://***:***@');
};

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/grandmapa';
  
  // Attach connection lifecycle event handlers once
  mongoose.connection.on('connected', () => {
    console.log('[MongoDB] Connection established successfully.');
  });

  mongoose.connection.on('error', (err) => {
    console.error(`[MongoDB] Runtime connection error: ${redactCredentials(err.message)}`);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('[MongoDB] Connection disconnected.');
  });

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000, // Timeout fast rather than hanging indefinitely
    });
    console.log(`[MongoDB] Initial connection established: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`[MongoDB] Initial connection failed: ${redactCredentials(error.message)}`);
    console.warn('[MongoDB] Backend will remain running in degraded mode. Database APIs will return 503 until MongoDB is available.');
    // Do NOT exit process: allow server to remain alive for health checks and API degradation
    return null;
  }
};

module.exports = connectDB;
