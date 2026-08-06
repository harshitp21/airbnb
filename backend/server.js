const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
let MongoMemoryServer = null;
if (!process.env.VERCEL) {
  try {
    MongoMemoryServer = require('mongodb-memory-server').MongoMemoryServer;
  } catch (e) {
    console.warn('MongoMemoryServer optional load skipped');
  }
}

const authRoutes = require('./routes/auth');
const listingRoutes = require('./routes/listings');
const bookingRoutes = require('./routes/bookings');
const reviewRoutes = require('./routes/reviews');
const ownerServicesRoutes = require('./routes/ownerServices');
const seedDatabase = require('./seed');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '10mb' }));

const path = require('path');
const fs = require('fs');

// Database connection logic with automated fallback
let isConnecting = null;
async function connectDB() {
  if (mongoose.connection.readyState === 1) return;
  if (isConnecting) return isConnecting;

  const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/airbnb_clone';

  isConnecting = (async () => {
    try {
      console.log('Connecting to MongoDB at:', MONGO_URI);
      await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 1500 });
      console.log('✅ Connected to MongoDB instance.');
      
      const count = await mongoose.model('Listing').countDocuments();
      if (count === 0) {
        console.log('Database empty, seeding sample properties...');
        await seedDatabase();
      }
    } catch (err) {
      if (MongoMemoryServer) {
        console.warn('⚠️ MongoDB connection failed. Attempting MongoMemoryServer fallback...');
        try {
          const mongod = await MongoMemoryServer.create();
          const uri = mongod.getUri();
          console.log('🚀 MongoMemoryServer started at:', uri);
          await mongoose.connect(uri);
          console.log('✅ Connected to In-Memory MongoDB.');
          await seedDatabase();
        } catch (memErr) {
          console.warn('⚠️ Serverless environment detected. Serving rich property fallbacks.');
        }
      } else {
        console.warn('⚠️ Serverless environment detected. Serving rich property fallbacks.');
      }
    }
  })();

  return isConnecting;
}

// Ensure DB middleware runs before routes
app.use((req, res, next) => {
  connectDB().catch(() => {});
  next();
});

// Dual-register routes under /api and root paths for Vercel serverless compatibility
app.use('/api/auth', authRoutes);
app.use('/auth', authRoutes);

app.use('/api/listings', listingRoutes);
app.use('/listings', listingRoutes);

app.use('/api/bookings', bookingRoutes);
app.use('/bookings', bookingRoutes);

app.use('/api/reviews', reviewRoutes);
app.use('/reviews', reviewRoutes);

app.use('/api/owner-services', ownerServicesRoutes);
app.use('/owner-services', ownerServicesRoutes);

app.get(['/api/health', '/health'], (req, res) => {
  res.json({ status: 'OK', message: 'Airbnb Backend API is healthy & running!' });
});

// Serve static frontend in production / build mode
const frontendDist = path.join(__dirname, '../frontend/dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

if (require.main === module) {
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`🌐 Server running on http://localhost:${PORT}`);
    });
  });
}

module.exports = app;
