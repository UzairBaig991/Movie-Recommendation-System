import axios from 'axios'

const API_BASE = process.env.API_BASE || 'http://localhost:4000/api'

const client = axios.create({ baseURL: API_BASE })

// attach admin token if present in localStorage
client.interceptors.request.use(cfg => {
	const token = localStorage.getItem('admin_token') || '';
	if (token) cfg.headers = { ...(cfg.headers||{}), Authorization: `Bearer ${token}` };
	return cfg;
});

export default client
