const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json()); // For future POST/JSON support

// Example data (replace with your real data or database)
const searchData = [
  { label: 'Gallery', path: '/Gallery' },
  { label: 'Places', path: '/Places' },
  { label: 'Services', path: '/Services' },
  { label: 'Guiders', path: '/Guiders' },
  { label: 'Hotel and Resort', path: '/hotel-resort' },
  { label: 'Travel Guiding', path: '/guiders' },
  { label: 'Transportation', path: '/transportation' },
  { label: 'Profile', path: '/profile' },
  // Add more items as needed
];

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API is running' });
});

// Search endpoint
app.get('/api/search', (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  const results = searchData.filter(item =>
    item.label.toLowerCase().includes(q)
  );
  res.json(results);
});

// Fallback for unknown API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});