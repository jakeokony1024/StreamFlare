require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { findShows } = require('./services/tmdb');

const app = express();
const PORT = Number(process.env.PORT) || 5001;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:3000';

app.disable('x-powered-by');
app.use((req, res, next) => {
    res.set({
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'no-referrer',
        'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
    });
    next();
});
app.use(express.json({ limit: '10kb' }));
app.use(cors({
    origin: FRONTEND_ORIGIN,
    methods: ['GET'],
}));

app.get('/api/shows', async (req, res) => {
    try {
        const data = await findShows({ region: req.query.region, query: req.query.q });
        res.json(data);
    } catch (err) {
        if (err.status === 400 || err.status === 503 || err.status === 502) {
            return res.status(err.status).json({ message: err.message });
        }
        console.error('Show lookup failed:', err);
        res.status(503).json({ message: 'Could not load streaming data right now. Please try again.' });
    }
});

if (require.main === module) {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
