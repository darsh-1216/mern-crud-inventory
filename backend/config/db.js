const mongoose = require('mongoose');
const dns = require('dns');

// Configure fallback DNS servers on Windows to prevent querySrv ECONNREFUSED errors with MongoDB Atlas
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
  // Ignore if network environment restricts setting custom DNS
}

// Disable command buffering globally so Mongoose fails fast when disconnected instead of timing out after 10s
mongoose.set('bufferCommands', false);

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern_simple_task';
  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 8000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    
    // Fallback attempt with localhost if 127.0.0.1 fails
    if (mongoURI.includes('127.0.0.1')) {
      const fallbackURI = mongoURI.replace('127.0.0.1', 'localhost');
      try {
        const conn = await mongoose.connect(fallbackURI, {
          serverSelectionTimeoutMS: 8000,
        });
        console.log(`MongoDB Connected via fallback: ${conn.connection.host}`);
        return true;
      } catch (fallbackErr) {
        console.error(`MongoDB Fallback Connection Error (${fallbackURI}): ${fallbackErr.message}`);
      }
    }
    return false;
  }
};

module.exports = connectDB;
