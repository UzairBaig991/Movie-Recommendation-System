const nlp = require('../services/nlpService');
const tmdb = require('../services/tmdbService');

exports.aiRecommend = async (req, res) => {
  try {
    const user = req.user;
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ message: 'Prompt required' });
    // parse intent
    const intent = nlp.parse(prompt);
    // build TMDB query from intent
    const q = intent.query || '';
    const results = await tmdb.search(q, 1);
    // simple filter by genre keywords
    const filtered = (results.results || []).filter(m => {
      if (!intent.genres || intent.genres.length === 0) return true;
      const genres = (m.genre_ids || []).map(String);
      return intent.genres.some(g => genres.includes(String(g)) || (m.title && m.title.toLowerCase().includes(g)));
    }).slice(0, 20);
    res.json({ prompt, intent, results: filtered });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'AI recommendation failed' });
  }
};
