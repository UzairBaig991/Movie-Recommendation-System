const User = require('../../models/User');

// Very simple user-based collaborative scoring: find users with overlapping favorites/ratings
async function scoreForUser(user, candidateIds) {
  const scores = {};
  // naive: find other users who rated same movies and aggregate
  try {
    // gather user's rated movie ids
    const userRated = new Set((user.ratings || []).map(r => r.movieId));
    const others = await User.find({ _id: { $ne: user._id }, 'ratings.0': { $exists: true } }).limit(200);
    const similarity = {};
    for (const other of others) {
      const otherRated = new Set((other.ratings || []).map(r => r.movieId));
      const intersection = [...userRated].filter(m => otherRated.has(m)).length;
      if (intersection === 0) continue;
      similarity[other._id] = intersection / Math.max(userRated.size, otherRated.size);
    }

    for (const id of candidateIds) scores[id] = 0;

    for (const otherId of Object.keys(similarity)) {
      const sim = similarity[otherId];
      const other = others.find(o => o._id.toString() === otherId);
      if (!other) continue;
      for (const r of other.ratings || []) {
        if (scores[r.movieId] === undefined) continue;
        scores[r.movieId] = (scores[r.movieId] || 0) + sim * (r.rating / 5);
      }
    }
  } catch (err) {
    console.error('collab error', err);
  }
  return scores;
}

module.exports = { scoreForUser };
