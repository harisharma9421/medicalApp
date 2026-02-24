const express = require('express');
const contactController = require('../controllers/contactController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Contact can be submitted anonymously or by an authenticated user.
router.post('/contact', authMiddleware, contactController.submitContact);

module.exports = router;

