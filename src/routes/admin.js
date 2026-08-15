const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');
const adminController = require('../controllers/adminController');

router.use(auth, isAdmin);

router.get('/users', adminController.listUsers);
router.get('/movies', adminController.listMovies);
router.post('/movies/:id', adminController.addMovieFromTmdb);
router.delete('/users/:id', adminController.deleteUser);
router.put('/users/:id/role', adminController.updateUserRole);

module.exports = router;
