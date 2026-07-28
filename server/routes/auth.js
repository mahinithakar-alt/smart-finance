const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');

router.post('/register', asyncHandler(authController.register));
router.post('/login', asyncHandler(authController.login));
router.get('/profile', protect, asyncHandler(authController.getProfile));
router.put('/profile', protect, asyncHandler(authController.updateProfile));

module.exports = router;
