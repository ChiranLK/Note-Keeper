// Load environment variables
require('dotenv').config();

// Import dependencies
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import route handlers
const authRoutes = require('./routes/auth');
const notesRoutes = require('./routes/notes'); // ✅ Make sure file is named exactly "notes.js"

// Mount API routes
app.use('/api', authRoutes);           // Handles /api/register and /api/login
app.use('/api/notes', notesRoutes);    // Handles /api/notes GET, POST, PUT, DELETE

// Test route
app.get('/', (req, res) => {
  res.send('✅ API is running...');
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection failed:', err.message));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
