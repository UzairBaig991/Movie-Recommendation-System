const express = require('express');
const router = express.Router();
const { aiRecommend } = require('../controllers/aiController');
const auth = require('../middleware/auth');

router.post('/recommend', auth, aiRecommend);

module.exports = router;
