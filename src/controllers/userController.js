const User = require('../models/User');
const Movie = require('../models/Movie');

exports.getProfile = async (req, res) => {
  const user = req.user.toObject();
  delete user.password;
  res.json(user);
};

exports.updateProfile = async (req, res) => {
  try {
    const updates = (({ name, profilePic, favoriteGenres, preferredLanguages, agePreference }) => ({ name, profilePic, favoriteGenres, preferredLanguages, agePreference }))(req.body);
    const user = await User.findByIdAndUpdate(req.userId, { $set: updates }, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update profile' });
  }
};

exports.addToHistory = async (req, res) => {
  try {
    const { movieId } = req.body;
    if (!movieId) return res.status(400).json({ message: 'movieId required' });
    const user = await User.findById(req.userId);
    user.watchHistory = user.watchHistory || [];
    user.watchHistory.push(movieId);
    await user.save();
    res.json({ watchHistory: user.watchHistory });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to add to history' });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json({ watchHistory: user.watchHistory || [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch history' });
  }
};

exports.getStats = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const moviesWatched = (user.watchHistory || []).length;
    // favorite genre from user's favoriteGenres or infer from watched movies
    let favoriteGenre = null;
    if (user.favoriteGenres && user.favoriteGenres.length) favoriteGenre = user.favoriteGenres[0];
    else if (user.watchHistory && user.watchHistory.length) {
      const movies = await Movie.find({ tmdbId: { $in: user.watchHistory } });
      const counts = {};
      movies.forEach(m => (m.genres || []).forEach(g => counts[g] = (counts[g] || 0) + 1));
      const sorted = Object.keys(counts).sort((a,b)=>counts[b]-counts[a]);
      favoriteGenre = sorted[0] || null;
    }
    const avgRating = user.ratings && user.ratings.length ? (user.ratings.reduce((s,r)=>s+r.rating,0)/user.ratings.length) : 0;
    res.json({ moviesWatched, favoriteGenre, avgRating });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to compute stats' });
  }
};
