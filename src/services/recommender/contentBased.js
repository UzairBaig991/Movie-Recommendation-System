const tmdb = require('../tmdbService');
const Movie = require('../../models/Movie');

function tokenize(text) {
  if (!text) return [];
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
}

function jaccard(aSet, bSet) {
  if (!aSet || !bSet) return 0;
  const a = new Set(aSet);
  const b = new Set(bSet);
  const inter = [...a].filter(x => b.has(x)).length;
  const uni = new Set([...a, ...b]).size;
  return uni === 0 ? 0 : inter / uni;
}

async function buildUserProfile(user) {
  const profile = { genres: new Set(user.favoriteGenres || []), actors: new Set(), directors: new Set(), keywords: new Set(), avgYear: null };
  const ids = new Set();
  (user.ratings || []).slice(-50).forEach(r => ids.add(r.movieId));
  (user.favorites || []).slice(-50).forEach(id => ids.add(id));
  (user.watchHistory || []).slice(-50).forEach(id => ids.add(id));

  const years = [];
  for (const id of ids) {
    try {
      const details = await tmdb.getMovieDetails(id);
      (details.genres || []).forEach(g => profile.genres.add(g.name));
      (details.credits?.cast || []).slice(0, 5).forEach(c => profile.actors.add((c.name||'').toLowerCase()));
      const directors = (details.credits?.crew || []).filter(c=>c.job==='Director').map(d=>d.name.toLowerCase());
      directors.forEach(d=>profile.directors.add(d));
      tokenize(details.overview).slice(0,50).forEach(w=>profile.keywords.add(w));
      if (details.release_date) years.push(Number((details.release_date||'').slice(0,4)));
    } catch (err) {
      // ignore
    }
  }
  if (years.length) profile.avgYear = Math.round(years.reduce((s,y)=>s+y,0)/years.length);
  return profile;
}

// Improved content-based scoring: genres, actors, director, overview keywords, year proximity, language.
async function scoreForUser(user, candidateIds) {
  const scores = {};
  const userProfile = await buildUserProfile(user);

  for (const id of candidateIds) {
    try {
      let movieDoc = await Movie.findOne({ tmdbId: id });
      let details;
      if (movieDoc && movieDoc.raw) details = movieDoc.raw;
      else details = await tmdb.getMovieDetails(id);

      const movieGenres = (details.genres || []).map(g=>g.name);
      const movieActors = (details.credits?.cast || []).slice(0,8).map(c=> (c.name||'').toLowerCase());
      const movieDirectors = (details.credits?.crew || []).filter(c=>c.job==='Director').map(d=>d.name.toLowerCase());
      const movieKeywords = tokenize(details.overview || '').slice(0,80);
      const movieYear = details.release_date ? Number(details.release_date.slice(0,4)) : null;
      const language = details.original_language;

      const genreScore = jaccard([...userProfile.genres], movieGenres);
      const actorScore = jaccard([...userProfile.actors], movieActors);
      const directorScore = movieDirectors.some(d=> userProfile.directors.has(d)) ? 1 : 0;
      const keywordScore = jaccard([...userProfile.keywords], movieKeywords);
      const yearScore = (userProfile.avgYear && movieYear) ? Math.max(0, 1 - Math.abs(movieYear - userProfile.avgYear)/40) : 0;
      const langScore = (user.preferredLanguages || []).map(x=>x.toLowerCase()).includes(String(language).toLowerCase()) ? 1 : 0;

      // weights tuned for importance
      const w = { genre: 0.28, actor: 0.22, director: 0.18, keywords: 0.15, year: 0.10, lang: 0.07 };
      const score = genreScore*w.genre + actorScore*w.actor + directorScore*w.director + keywordScore*w.keywords + yearScore*w.year + langScore*w.lang;
      scores[id] = score;
    } catch (err) {
      scores[id] = 0;
    }
  }
  return scores;
}

module.exports = { scoreForUser };
