jest.setTimeout(30000);
const contentBased = require('../src/services/recommender/contentBased');
const tmdb = require('../src/services/tmdbService');

jest.mock('../src/services/tmdbService');

test('content-based scoring prefers matching genres and actors', async () => {
  // mock getMovieDetails for user history movie and candidate
  tmdb.getMovieDetails.mockImplementation(async (id) => {
    if (id === 1) return {
      id: 1,
      title: 'User Movie',
      genres: [{name:'Animation'},{name:'Adventure'}],
      original_language: 'en',
      overview: 'a fun animated adventure',
      credits: { cast: [{name:'Actor A'}], crew: [{job:'Director', name:'Dir X'}] },
      release_date: '2015-01-01'
    };
    if (id === 2) return {
      id: 2,
      title: 'Candidate Movie',
      genres: [{name:'Animation'},{name:'Family'}],
      original_language: 'en',
      overview: 'fun family animation with Actor A',
      credits: { cast: [{name:'Actor A'}], crew: [{job:'Director', name:'Dir Y'}] },
      release_date: '2016-05-01'
    };
    return {};
  });

  // build a fake user who rated movie 1
  const user = {
    favoriteGenres: ['Animation'],
    preferredLanguages: ['en'],
    ratings: [{ movieId: 1, rating: 5 }],
    favorites: [],
    watchHistory: [1]
  };

  const scores = await contentBased.scoreForUser(user, [2]);
  expect(scores[2]).toBeGreaterThan(0);
});
