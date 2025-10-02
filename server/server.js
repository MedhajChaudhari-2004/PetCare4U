// 1. Import Dependencies
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// 2. Load Environment Variables
// This line loads the variables from the .env file into process.env
dotenv.config();

// 3. Initialize Express App
const app = express();

// 4. Apply Middleware
// Enable Cross-Origin Resource Sharing for all routes.
// This allows your React Native frontend to make requests to this backend.
app.use(cors());

// Enable the express.json middleware to parse incoming JSON payloads.
// This is necessary for handling POST/PUT requests with a JSON body.
app.use(express.json());

// 5. Connect to MongoDB
// Retrieve the MongoDB connection string and port from environment variables
const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000; // Use port from .env or default to 5000

// Mongoose connect returns a Promise. We use .then() for success and .catch() for errors.
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Successfully connected to MongoDB Atlas!');
    // Once connected to the DB, we can start our server.
    app.listen(PORT, () => {
      console.log(`Server is running on port: ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Connection error:', error.message);
  });

// 6. Define a Basic Route for Testing
// This is a simple GET route to check if the server is up and running.
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Welcome to the FurryPets API!' });
});

// --- Future API Routes will be added below ---
// For example:
// const userRoutes = require('./routes/userRoutes');
// app.use('/api/users', userRoutes);
