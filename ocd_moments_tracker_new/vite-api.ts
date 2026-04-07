// @ts-nocheck
import express from 'express';
import cors from 'cors';
import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pkg;
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

export function apiPlugin() {
    return {
        name: 'api-plugin',
        configureServer(server: any) {
            const app = express();
            app.use(express.json());
            app.use(cors());

            const extractUser = (req: any, res: any, next: any) => {
                const userId = req.headers['x-user-id'];
                if (!userId) {
                    return res.status(401).json({ error: 'Unauthorized: Missing x-user-id header' });
                }
                req.userId = userId;
                next();
            };

            // Initialize user (upsert)
            app.post('/api/users/initialize', extractUser, async (req: any, res: any) => {
                try {
                    await pool.query(
                        'INSERT INTO users (id) VALUES ($1) ON CONFLICT (id) DO NOTHING',
                        [req.userId]
                    );
                    res.json({ success: true });
                } catch (err: any) {
                    console.error('Error in /api/users/initialize:', err);
                    res.status(500).json({ error: err.message });
                }
            });

            // Get all entries (grouped by day)
            app.get('/api/entries/grouped', extractUser, async (req: any, res: any) => {
                try {
                    const result = await pool.query(
                        'SELECT * FROM entries WHERE user_id = $1 ORDER BY timestamp DESC',
                        [req.userId]
                    );
                    const grouped: Record<string, any[]> = {};
                    result.rows.forEach((row: any) => {
                        const date = new Date(row.timestamp).toLocaleDateString('en-CA');
                        if (!grouped[date]) grouped[date] = [];
                        grouped[date].push({ ...row, customLocation: row.custom_location });
                    });
                    res.json(grouped);
                } catch (err: any) {
                    console.error('Error in /api/entries/grouped:', err);
                    res.status(500).json({ error: err.message });
                }
            });

            // Get recent entries by location
            app.get('/api/entries/recent', extractUser, async (req: any, res: any) => {
                const { location, limit = 4 } = req.query;
                try {
                    const result = await pool.query(
                        'SELECT * FROM entries WHERE user_id = $1 AND location = $2 ORDER BY timestamp DESC LIMIT $3',
                        [req.userId, location, parseInt(limit as string)]
                    );
                    res.json(result.rows.map((r: any) => ({ ...r, customLocation: r.custom_location })));
                } catch (err: any) {
                    console.error('Error in /api/entries/recent:', err);
                    res.status(500).json({ error: err.message });
                }
            });

            // Get entries for a week
            app.get('/api/entries/week', extractUser, async (req: any, res: any) => {
                const { weeksAgo = 0 } = req.query;
                try {
                    const result = await pool.query(
                        'SELECT * FROM entries WHERE user_id = $1 ORDER BY timestamp DESC',
                        [req.userId]
                    );
                    const now = new Date();
                    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() - (Number(weeksAgo) * 7));
                    start.setHours(0, 0, 0, 0);
                    const end = new Date(start);
                    end.setDate(end.getDate() + 7);
                    const filtered = result.rows.filter((e: any) => {
                        const d = new Date(e.timestamp);
                        return d >= start && d < end;
                    });
                    res.json(filtered);
                } catch (err: any) {
                    console.error('Error in /api/entries/week:', err);
                    res.status(500).json({ error: err.message });
                }
            });

            // Save a new entry
            app.post('/api/entries', extractUser, async (req: any, res: any) => {
                const { timestamp, location, customLocation, urge, response } = req.body;
                try {
                    const result = await pool.query(
                        'INSERT INTO entries (timestamp, location, custom_location, urge, response, user_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
                        [timestamp || new Date(), location, customLocation || null, urge, response, req.userId]
                    );
                    res.json({ ...result.rows[0], customLocation: result.rows[0].custom_location });
                } catch (err: any) {
                    console.error('Error in POST /api/entries:', err);
                    res.status(500).json({ error: err.message });
                }
            });

            server.middlewares.use(app);
        }
    };
}
