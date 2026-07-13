const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const dns = require('dns'); // 1. Import the built-in Node.js DNS module

// 2. Force Node.js to resolve addresses using IPv4 first.
// This prevents Windows DNS from failing on the modern MongoDB SRV records.
dns.setServers(['8.8.8.8', '1.1.1.1']);


// Load environment variables from our .env file
dotenv.config();

const app = express();
app.use(express.json()); // Allows our app to read JSON data sent to it

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

// Connect to MongoDB Atlas
mongoose.connect(MONGO_URI)
  .then(() => console.log('🚀 Connected to MongoDB Atlas successfully!'))
  .catch(err => console.error('❌ Database connection error:', err));

// Test Endpoint
app.get('/', (req, res) => {
  res.json({ status: "Success", message: "Hello from Node.js!" });
});

// Health check endpoint (Kubernetes will use this later to see if our container is alive)
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});