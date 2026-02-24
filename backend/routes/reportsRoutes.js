const express = require('express');
const reportsController = require('../controllers/reportsController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/reports', authMiddleware, reportsController.listReports);

module.exports = router;

