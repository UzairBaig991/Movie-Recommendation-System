const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const userController = require('../controllers/userController');

router.use(auth);

router.get('/me', userController.getProfile);
router.put('/me', userController.updateProfile);
router.post('/history', userController.addToHistory);
router.get('/history', userController.getHistory);
router.get('/stats', userController.getStats);

module.exports = router;
