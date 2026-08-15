let token = null
const base = '/api'
function setToken(t){ token = t }

async function request(path, opts={}){
  const headers = opts.headers || {}
  if (token) headers['Authorization'] = `Bearer ${token}`
  headers['Content-Type'] = headers['Content-Type'] || 'application/json'
  const res = await fetch(base + path, { ...opts, headers })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export default {
  setToken,
  get: (p) => request(p, { method: 'GET' }),
  post: (p, body) => request(p, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  put: (p, body) => request(p, { method: 'PUT', body: body ? JSON.stringify(body) : undefined }),
}
