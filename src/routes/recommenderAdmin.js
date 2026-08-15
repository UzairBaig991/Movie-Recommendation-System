const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');
const adminCtrl = require('../controllers/recommenderAdminController');

router.use(auth, isAdmin);

router.get('/weights', adminCtrl.getWeights);
router.put('/weights', adminCtrl.updateWeights);
router.get('/evaluate', adminCtrl.evaluateForUser);

module.exports = router;
