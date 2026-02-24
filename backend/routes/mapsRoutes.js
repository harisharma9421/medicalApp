const express = require('express');
const rateLimit = require('express-rate-limit');
const mapsController = require('../controllers/mapsController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Rate limit to protect Google Maps API usage and backend resources.
const mapsLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50, // max 50 requests per IP per window
  standardHeaders: true,
  legacyHeaders: false,
});

router.get(
  '/nearby-hospitals',
  authMiddleware,
  mapsLimiter,
  mapsController.getNearbyHospitals
);

module.exports = router;

