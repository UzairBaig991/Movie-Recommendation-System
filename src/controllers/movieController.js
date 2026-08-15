const tmdb = require('../services/tmdbService');
const User = require('../models/User');
const Movie = require('../models/Movie');

exports.getMovies = async (req, res) => {
  try {
    const { q, page } = req.query;
    let data;
    if (q) data = await tmdb.search(q, page || 1);
    else data = await tmdb.popular(page || 1);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch movies' });
  }
};

exports.getMovieById = async (req, res) => {
  try {
    const tmdbId = Number(req.params.id);
    const data = await tmdb.getMovieDetails(tmdbId);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch movie' });
  }
};

exports.rateMovie = async (req, res) => {
  try {
    const userId = req.userId;
    const tmdbId = Number(req.params.id);
    const { rating } = req.body;
    if (!rating || rating < 1 || rating > 5) return res.status(400).json({ message: 'Rating 1-5 required' });
    const user = await User.findById(userId);
    const existing = user.ratings.find(r => r.movieId === tmdbId);
    if (existing) existing.rating = rating;
    else user.ratings.push({ movieId: tmdbId, rating });
    await user.save();
    // Cache movie
    const details = await tmdb.getMovieDetails(tmdbId);
    await Movie.updateOne({ tmdbId }, { $set: { title: details.title, raw: details } }, { upsert: true });
    res.json({ message: 'Rating saved' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to save rating' });
  }
};

exports.toggleFavorite = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const tmdbId = Number(req.params.id);
    const i = user.favorites.indexOf(tmdbId);
    if (i === -1) user.favorites.push(tmdbId);
    else user.favorites.splice(i, 1);
    await user.save();
    res.json({ favorites: user.favorites });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to toggle favorite' });
  }
};

exports.addToWatchlist = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const tmdbId = Number(req.params.id);
    if (!user.watchlist.includes(tmdbId)) user.watchlist.push(tmdbId);
    await user.save();
    res.json({ watchlist: user.watchlist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to add to watchlist' });
  }
};
