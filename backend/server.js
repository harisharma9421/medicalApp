const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const symptomRoutes = require('./routes/symptomRoutes');
const userRoutes = require('./routes/userRoutes');
const contactRoutes = require('./routes/contactRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const mapsRoutes = require('./routes/mapsRoutes');
const reportsRoutes = require('./routes/reportsRoutes');
const jwt = require('jsonwebtoken');

const app = express();

// Basic security-focused CORS configuration; origins can be tightened via env
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);

app.use(express.json());
app.use(morgan('dev'));

// Connect to MongoDB
const mongoUri = process.env.MONGO_URI;
if (!mongoUri) {
  console.error('MONGO_URI is not set in environment.');
  process.exit(1);
}

mongoose
  .connect(mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend API running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api', contactRoutes);
app.use('/api', analyticsRoutes);
app.use('/api', reportsRoutes);
// Small wrapper to support token in query string for PDF downloads initiated via window.open.
app.use('/api/symptoms', (req, res, next) => {
  if (!req.headers.authorization && req.query.token) {
    try {
      const payload = jwt.verify(req.query.token, process.env.JWT_SECRET);
      req.user = { id: payload.id, email: payload.email };
    } catch (e) {
      return res.status(401).json({ message: 'Invalid token in query parameter' });
    }
  }
  return symptomRoutes(req, res, next);
});

app.use('/api/maps', mapsRoutes);

// Centralized error handler to avoid leaking stack traces in production
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  const status = err.statusCode || 500;
  res.status(status).json({
    message: err.message || 'Internal server error',
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});

