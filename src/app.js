const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const movieRoutes = require('./routes/movies');
const recRoutes = require('./routes/recommendations');
const aiRoutes = require('./routes/ai');
const adminRoutes = require('./routes/admin');
const userRoutes = require('./routes/user');
const recommenderAdminRoutes = require('./routes/recommenderAdmin');

const app = express();

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/movies', movieRoutes);
app.use('/api/recommendations', recRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/user', userRoutes);
app.use('/api/admin/recommender', recommenderAdminRoutes);

app.get('/', (req, res) => res.json({ ok: true, message: 'CineMind backend' }));

module.exports = app;
