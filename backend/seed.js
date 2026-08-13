require('dotenv').config();
const connectDB = require('./config/db');
const { seedProducts } = require('./services/productService');

const runSeed = async () => {
  console.log('Connecting to MongoDB database...');
  const connected = await connectDB();
  if (!connected) {
    console.error('Could not connect to MongoDB. Please ensure MongoDB server (mongod) is running at 127.0.0.1:27017 or check your MONGO_URI in backend/.env');
    process.exit(1);
  }

  try {
    const products = await seedProducts();
    console.log(`Successfully seeded ${products.length} products into MongoDB database!`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

runSeed();
