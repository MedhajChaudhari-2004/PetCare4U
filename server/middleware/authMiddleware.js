const jwt = require('jsonwebtoken');
// Correctly import the ES Module 'userModel' using require and .default
const userModel = require('../models/userModel.js').default;

const protect = async (req, res, next) => {
  let token;

  // Check for the Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // 1. Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Add a console.log to see if the token is being received
      // console.log('Token received:', token);

      // 2. Verify the token
      if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is not defined in .env file');
      }
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 3. Get user from the token's ID and attach to request object
      // Exclude the password field from the result
      req.user = await userModel.findById(decoded.id).select('-password');

      if (!req.user) {
        // This handles the case where the user has been deleted but the token still exists
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }

      // 4. Move to the next function (the controller)
      next();
    } catch (error) {
      console.error('Token verification failed:', error.message);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  // If there's no token at all
  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};

module.exports = { protect };