const axios = require('axios');

const apiKey = process.env.TMDB_API_KEY;
const client = axios.create({ baseURL: 'https://api.themoviedb.org/3', timeout: 10000 });

async function search(query, page = 1) {
  const res = await client.get('/search/movie', { params: { api_key: apiKey, query, page } });
  return res.data;
}

async function popular(page = 1) {
  const res = await client.get('/movie/popular', { params: { api_key: apiKey, page } });
  return res.data;
}

async function getMovieDetails(id) {
  const res = await client.get(`/movie/${id}`, { params: { api_key: apiKey, append_to_response: 'credits,videos' } });
  return res.data;
}

module.exports = { search, popular, getMovieDetails };
