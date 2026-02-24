const express = require('express');
const analyticsController = require('../controllers/analyticsController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/symptoms/analytics', authMiddleware, analyticsController.getSymptomAnalytics);

module.exports = router;

