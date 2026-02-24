const express = require('express');
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.put('/update-profile', authMiddleware, userController.updateProfile);
router.get('/stats', authMiddleware, userController.getStats);

module.exports = router;

