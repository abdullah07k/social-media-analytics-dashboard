const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from 'public' directory
app.use(express.static('public'));

// GET route for metrics
app.get('/api/metrics', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM daily_metrics ORDER BY date, platform');
        
        const metrics = result.rows;
        
        // Calculate totals
        const totalFollowers = metrics.reduce((sum, row) => sum + row.followers, 0);
        const totalLikes = metrics.reduce((sum, row) => sum + row.likes, 0);
        const totalComments = metrics.reduce((sum, row) => sum + row.comments, 0);
        
        // Group data by platform
        const instagramData = metrics.filter(m => m.platform === 'Instagram');
        const twitterData = metrics.filter(m => m.platform === 'Twitter');
        
        res.json({
            total: {
                followers: totalFollowers,
                engagementRate: ((totalLikes + totalComments) / totalFollowers * 100).toFixed(1),
                impressions: 2400000,
                growth: totalFollowers - (instagramData[0]?.followers || 0) - (twitterData[0]?.followers || 0)
            },
            instagram: instagramData.map(row => ({
                day: row.date.toLocaleDateString('en-US', { weekday: 'short' }),
                followers: row.followers,
                likes: row.likes,
                comments: row.comments
            })),
            twitter: twitterData.map(row => ({
                day: row.date.toLocaleDateString('en-US', { weekday: 'short' }),
                followers: row.followers,
                likes: row.likes,
                comments: row.comments
            }))
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Database error' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
