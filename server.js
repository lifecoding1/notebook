require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Atlas Connection
const mongoURI = process.env.MONGO_URI || 'mongodb+srv://project1:IrdH6bUF1urBQ71r@cluster0.nxctgg4.mongodb.net/?appName=Cluster0';

// Connect to MongoDB
mongoose.connect(mongoURI)
  .then(async () => {
    console.log('✓ Connected to MongoDB Atlas');
    
    // Drop old users collection if exists with old schema (username field)
    try {
      const collections = await mongoose.connection.db.listCollections().toArray();
      const userCollection = collections.find(c => c.name === 'users');
      if (userCollection) {
        await mongoose.connection.db.dropCollection('users');
        console.log('✓ Dropped old users collection with incompatible schema');
      }
    } catch (e) {
      console.log('Note: Could not check/drop old collection:', e.message);
    }
  })
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

// Serve React app for any unknown routes (SPA support)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
