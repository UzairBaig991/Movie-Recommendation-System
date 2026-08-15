# CineMind Backend (scaffold)

This repository contains a starter backend for CineMind, an AI-powered movie & animation recommendation system.

Features included in this scaffold:
- Express.js REST API
- MongoDB (Mongoose) models for Users and Movies
- JWT authentication
- TMDB integration service (requires TMDB API key)
- Simple hybrid recommender (content-based + collaborative placeholder)
- Dockerfile and docker-compose for local development

Quick start (local):

1. Copy `.env.example` to `.env` and fill values (TMDB API key, JWT secret, MongoDB URI).
2. Install dependencies:

```bash
npm install
```

3. Start in development:

```bash
npm run dev
```

API endpoints (examples):
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/movies` (TMDB-backed)
- `GET /api/movies/:id`
- `POST /api/movies/:id/rating` (auth)
- `GET /api/recommendations` (auth)

Admin endpoints (require an admin user and Bearer token):
- `GET /api/admin/users` — list users (no passwords)
- `GET /api/admin/movies` — list cached movies
- `POST /api/admin/movies/:id` — cache TMDB movie by id
- `DELETE /api/admin/users/:id` — delete a user
- `PUT /api/admin/users/:id/role` — update user role (`user` or `admin`)
