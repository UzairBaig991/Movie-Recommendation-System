const express = require('express');
const router = express.Router();
const { getMovies, getMovieById, rateMovie, toggleFavorite, addToWatchlist } = require('../controllers/movieController');
const auth = require('../middleware/auth');

router.get('/', getMovies);
router.get('/:id', getMovieById);
router.post('/:id/rating', auth, rateMovie);
router.post('/:id/favorite', auth, toggleFavorite);
router.post('/:id/watchlist', auth, addToWatchlist);

module.exports = router;
