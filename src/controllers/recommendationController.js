const contentBased = require('../services/recommender/contentBased');
const collaborative = require('../services/recommender/collaborative');
const itemBased = require('../services/recommender/itemBased');
const tmdb = require('../services/tmdbService');

exports.getRecommendations = async (req, res) => {
  try {
    const user = req.user; // populated by auth middleware
    // get candidate movies from TMDB popular + user's favorites
    const popular = await tmdb.popular(1);
    const candidates = (popular.results || []).slice(0, 50).map(m => m.id);

    // content-based scores
    const contentScores = await contentBased.scoreForUser(user, candidates);
    const collabScores = await collaborative.scoreForUser(user, candidates);

    // combine weights
    // weights are read from persistent recommenderStore (admin-editable)
    const recommenderStore = require('../config/recommenderStore');
    const weights = recommenderStore.getWeights();
    const combined = {};
    const detailsMap = {};
    const itemScores = await itemBased.scoreForUser(user, candidates);
    candidates.forEach(id => {
      const c = contentScores[id] || 0;
      const it = itemScores[id] || 0;
      const b = collabScores[id] || 0;
      const p = (popular.results.find(m => m.id === id)?.popularity) || 0;
      const popNorm = p / 100;
      const score = weights.content * c + weights.item * it + weights.collaborative * b + weights.popularity * popNorm;
      combined[id] = score;
    });

    const sorted = Object.keys(combined).sort((a, b) => combined[b] - combined[a]).slice(0, 20);
    const movies = await Promise.all(sorted.map(async id => {
      const details = await tmdb.getMovieDetails(Number(id));
      const c = contentScores[id] || 0;
      const b = collabScores[id] || 0;
      const p = (popular.results.find(m => m.id === Number(id))?.popularity) || 0;
      const popNorm = p / 100;
      const reason = [];
      if (c > 0) reason.push(`Content similarity: ${(c*100).toFixed(0)}%`);
      if (b > 0) reason.push(`Collaborative signal: ${(b*100).toFixed(0)}%`);
      if (popNorm > 0) reason.push(`Popularity: ${p.toFixed(0)}`);
      return { movie: details, score: combined[id], reason: reason.join(' | ') };
    }));

    res.json({ results: movies, note: 'Hybrid (content+collab+popularity). Each item includes score and reason.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to compute recommendations' });
  }
};
