const User = require('../../models/User');
const Movie = require('../../models/Movie');

// Item-based collaborative filtering (co-occurrence of ratings/favorites)
// For each candidate movie, score = sum_over_movies_user_liked(sim(candidate, movie) * user_pref)
// Where sim(movieA, movieB) = cooccurrence / sqrt(popA*popB)

async function buildItemPopularities() {
  const users = await User.find({}).select('favorites ratings').lean();
  const pop = {}; // movieId -> count
  users.forEach(u => {
    (u.favorites || []).forEach(m => pop[m] = (pop[m] || 0) + 1);
    (u.ratings || []).forEach(r => { if (r.rating >= 4) pop[r.movieId] = (pop[r.movieId] || 0) + 1 });
  });
  return pop;
}

async function buildCooccurrenceMatrix() {
  const users = await User.find({}).select('favorites ratings').lean();
  const co = {}; // a -> { b: count }
  users.forEach(u => {
    const items = new Set();
    (u.favorites || []).forEach(m => items.add(m));
    (u.ratings || []).forEach(r => { if (r.rating >= 4) items.add(r.movieId) });
    const arr = Array.from(items);
    for (let i=0;i<arr.length;i++) for (let j=i+1;j<arr.length;j++) {
      const a = arr[i], b = arr[j];
      co[a] = co[a] || {}; co[b] = co[b] || {};
      co[a][b] = (co[a][b] || 0) + 1;
      co[b][a] = (co[b][a] || 0) + 1;
    }
  });
  return co;
}

async function scoreForUser(user, candidateIds) {
  const scores = {};
  const pop = await buildItemPopularities();
  const co = await buildCooccurrenceMatrix();
  const userItems = new Set((user.favorites || []).concat((user.ratings||[]).filter(r=>r.rating>=4).map(r=>r.movieId)));

  // precompute similarity between candidate and user items
  for (const cid of candidateIds) {
    let s = 0;
    for (const ui of userItems) {
      const coCount = (co[cid] && co[cid][ui]) || 0;
      const sim = coCount / Math.sqrt((pop[cid]||1) * (pop[ui]||1));
      s += sim;
    }
    scores[cid] = s;
  }
  return scores;
}

module.exports = { scoreForUser };
