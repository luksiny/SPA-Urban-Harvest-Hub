import express from 'express';
import path from 'path';
import cors from 'cors';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve static files from the React build
app.use(express.static(path.join(__dirname, 'dist')));

// API Endpoints
// Read data from the local JSON file (simulating a database)
const getData = () => {
    try {
        const dataPath = path.join(__dirname, 'src', 'data.json');
        const data = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading data.json", error);
        return [];
    }
};

app.get('/api/products', (req, res) => {
    const data = getData();
    res.json(data);
});

app.get('/api/workshops', (req, res) => {
    // Mock data for workshops
    res.json([
        { id: 1, title: 'Urban Composting 101', date: '2026-02-15', location: 'Brooklyn Community Garden' },
        { id: 2, title: 'Balcony Gardening Secrets', date: '2026-02-22', location: 'Online' },
        { id: 3, title: 'Seed Starting Workshop', date: '2026-03-01', location: 'Queens Botanical' }
    ]);
});

app.get('/api/events', (req, res) => {
    // Mock data for events
    res.json([
        { id: 1, title: 'Harvest Festival', date: '2026-10-15' },
        { id: 2, title: 'Green Swap Meet', date: '2026-06-20' }
    ]);
});

// Handle React routing, return all requests to React app
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
