const express = require('express');
const symptomController = require('../controllers/symptomController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Protected routes for symptom checking and history
router.post('/check', authMiddleware, symptomController.checkSymptoms);
router.get('/history', authMiddleware, symptomController.getHistory);
router.get('/report/:id', authMiddleware, symptomController.generateReport);

module.exports = router;

