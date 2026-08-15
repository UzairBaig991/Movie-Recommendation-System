const User = require('../models/User');
const Movie = require('../models/Movie');
const tmdb = require('../services/tmdbService');

exports.listUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').lean();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to list users' });
  }
};

exports.listMovies = async (req, res) => {
  try {
    const movies = await Movie.find().lean();
    res.json(movies);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to list movies' });
  }
};

exports.addMovieFromTmdb = async (req, res) => {
  try {
    const tmdbId = Number(req.params.id);
    const details = await tmdb.getMovieDetails(tmdbId);
    const doc = await Movie.findOneAndUpdate({ tmdbId }, {
      tmdbId,
      title: details.title,
      overview: details.overview,
      genres: (details.genres || []).map(g => g.name),
      releaseDate: details.release_date,
      language: details.original_language,
      posterPath: details.poster_path,
      popularity: details.popularity,
      voteAverage: details.vote_average,
      raw: details
    }, { upsert: true, new: true });
    res.json(doc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to add movie' });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    await User.deleteOne({ _id: id });
    res.json({ message: 'User deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete user' });
  }
};

exports.updateUserRole = async (req, res) => {
  try {
    const id = req.params.id;
    const { role } = req.body;
    if (!['user','admin'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
    const user = await User.findByIdAndUpdate(id, { role }, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update role' });
  }
};
