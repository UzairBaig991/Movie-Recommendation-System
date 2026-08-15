const recommenderStore = require('../config/recommenderStore');
const User = require('../models/User');
const tmdb = require('../services/tmdbService');
const contentBased = require('../services/recommender/contentBased');
const collaborative = require('../services/recommender/collaborative');
const itemBased = require('../services/recommender/itemBased');

exports.getWeights = async (req, res) => {
  const weights = recommenderStore.getWeights();
  res.json({ weights });
};

exports.updateWeights = async (req, res) => {
  const { weights } = req.body;
  if (!weights) return res.status(400).json({ message: 'weights required' });
  // basic validation
  const keys = ['content', 'item', 'collaborative', 'popularity'];
  for (const k of keys) if (weights[k] === undefined) return res.status(400).json({ message: `missing ${k}` });
  const saved = recommenderStore.setWeights(weights);
  res.json({ weights: saved });
};

exports.evaluateForUser = async (req, res) => {
  try {
    const userId = req.query.userId;
    let user;
    if (userId) {
      user = await User.findById(userId).lean();
      if (!user) return res.status(404).json({ message: 'user not found' });
    } else {
      user = await User.findOne({ role: 'user' }).lean();
      if (!user) return res.status(404).json({ message: 'no sample user available' });
    }

    // build candidate pool from popular
    const popular = await tmdb.popular(1);
    const candidates = (popular.results || []).slice(0, 50).map(m => m.id);

    const contentScores = await contentBased.scoreForUser(user, candidates);
    const collabScores = await collaborative.scoreForUser(user, candidates);
    const itemScores = await itemBased.scoreForUser(user, candidates);
    const weights = recommenderStore.getWeights();

    const combined = {};
    candidates.forEach(id => {
      const c = contentScores[id] || 0;
      const it = itemScores[id] || 0;
      const b = collabScores[id] || 0;
      const p = (popular.results.find(m => m.id === id)?.popularity) || 0;
      const popNorm = p / 100;
      const score = weights.content * c + weights.item * it + weights.collaborative * b + weights.popularity * popNorm;
      combined[id] = { score, components: { content: c, item: it, collaborative: b, popularity: popNorm }, popularity: p };
    });

    const sorted = Object.keys(combined).sort((a, b) => combined[b].score - combined[a].score).slice(0, 20);
    const results = await Promise.all(sorted.map(async id => {
      const details = await tmdb.getMovieDetails(Number(id));
      return { id: Number(id), movie: details, ...combined[id] };
    }));

    res.json({ user: { _id: user._id, email: user.email }, weights, results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'evaluation failed' });
  }
};
