import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    // --- NEWLY ADDED FIELDS ---

    // avatarUrl will store the URL to the user's profile picture.
    // It's not required and defaults to an empty string.
    avatarUrl: { type: String, default: '' },

    // Location is stored in GeoJSON format. This is the standard for geospatial data.
    // It allows for efficient location-based queries in MongoDB.
    location: {
      type: {
        type: String,
        enum: ['Point'], // The type must always be 'Point'
        default: 'Point'
      },
      coordinates: {
        type: [Number], // Array of numbers for [longitude, latitude]
        default: [0, 0]
      }
    },

    // --- EXISTING FIELDS ---
    verifyOtp: { type: String, default: '' },
    verifyOtpExpireAt: { type: Number, default: 0 },
    isAccountVerified: { type: Boolean, default: false },
    resetOtp: { type: String, default: '' },
    resetOtpExpireAt: { type: Number, default: 0 },

}, { timestamps: true }); // Adding timestamps is good practice

// Create a 2dsphere index on the location field for geospatial queries
userSchema.index({ location: '2dsphere' });

const userModel = mongoose.models.user || mongoose.model('user', userSchema);

export default userModel;
