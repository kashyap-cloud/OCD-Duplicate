// @ts-nocheck
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(cors());

const { Pool } = pkg;
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

const extractUser = (req, res, next) => {
    const userId = req.headers['x-user-id'];
    if (!userId) return res.status(401).json({ error: 'Unauthorized: Missing x-user-id header' });
    req.userId = userId;
    next();
};

// Health Check
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));

// API routes
const api = express.Router();

api.post('/users/initialize', extractUser, async (req, res) => {
    try {
        await pool.query('INSERT INTO users (id) VALUES ($1) ON CONFLICT (id) DO NOTHING', [req.userId]);
        res.json({ success: true });
    } catch (err) {
        console.error('Error in /users/initialize:', err);
        res.status(500).json({ error: err.message });
    }
});

api.get('/entries/grouped', extractUser, async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM entries WHERE user_id = $1 ORDER BY timestamp DESC', [req.userId]);
        const grouped = {};
        result.rows.forEach(row => {
            const date = new Date(row.timestamp).toLocaleDateString('en-CA');
            if (!grouped[date]) grouped[date] = [];
            grouped[date].push({ ...row, customLocation: row.custom_location });
        });
        res.json(grouped);
    } catch (err) {
        console.error('Error in /entries/grouped:', err);
        res.status(500).json({ error: err.message });
    }
});

api.get('/entries/recent', extractUser, async (req, res) => {
    const { location, limit = 4 } = req.query;
    try {
        const result = await pool.query(
            'SELECT * FROM entries WHERE user_id = $1 AND location = $2 ORDER BY timestamp DESC LIMIT $3',
            [req.userId, location, parseInt(limit)]
        );
        res.json(result.rows.map(r => ({ ...r, customLocation: r.custom_location })));
    } catch (err) {
        console.error('Error in /entries/recent:', err);
        res.status(500).json({ error: err.message });
    }
});

api.get('/entries/week', extractUser, async (req, res) => {
    const { weeksAgo = 0 } = req.query;
    try {
        const result = await pool.query('SELECT * FROM entries WHERE user_id = $1 ORDER BY timestamp DESC', [req.userId]);
        const now = new Date();
        const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() - (Number(weeksAgo) * 7));
        start.setHours(0, 0, 0, 0);
        const end = new Date(start);
        end.setDate(end.getDate() + 7);
        const filtered = result.rows.filter(e => {
            const d = new Date(e.timestamp);
            return d >= start && d < end;
        });
        res.json(filtered);
    } catch (err) {
        console.error('Error in /entries/week:', err);
        res.status(500).json({ error: err.message });
    }
});

api.post('/entries', extractUser, async (req, res) => {
    const { timestamp, location, customLocation, urge, response } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO entries (timestamp, location, custom_location, urge, response, user_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [timestamp || new Date(), location, customLocation || null, urge, response, req.userId]
        );
        res.json({ ...result.rows[0], customLocation: result.rows[0].custom_location });
    } catch (err) {
        console.error('Error in POST /entries:', err);
        res.status(500).json({ error: err.message });
    }
});

// Mount API — Nginx will proxy /ocd_moments/api → /api
app.use('/api', api);

// Redirect root to slug
app.get('/', (req, res) => res.redirect('/ocd_moments/'));

// Serve static files
app.use('/ocd_moments', express.static(path.join(__dirname, 'dist'), {
    setHeaders: (res, p) => { if (p.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache'); }
}));

// SPA fallback
app.get(['/ocd_moments', '/ocd_moments/*'], (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, '0.0.0.0', () => {
    console.log('------------------------------------------------');
    console.log(`🚀 Production server running on port ${PORT}`);
    console.log(`📁 Static files: ${path.join(__dirname, 'dist')}`);
    console.log(`🔗 API Base: /api`);
    console.log('------------------------------------------------');
});
