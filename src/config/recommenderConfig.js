// Simple in-memory recommender weights that can be read/updated by admin
const config = {
  weights: {
    content: 0.42,
    item: 0.28,
    collaborative: 0.20,
    popularity: 0.10
  }
};

module.exports = config;
