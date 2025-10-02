import mongoose from "mongoose";

// We define a simple schema for health records to be stored as a sub-document array.
const healthRecordSchema = new mongoose.Schema({
  recordType: {
    type: String,
    required: true,
    enum: ['Vaccination', 'Vet Visit', 'Medication', 'Allergy', 'Note'], // Example types
  },
  date: {
    type: Date,
    required: true,
  },
  details: {
    type: String,
    required: true,
  },
  vetName: {
    type: String,
    default: '',
  }
});

const petSchema = new mongoose.Schema({
  // This creates a direct link to the User model.
  // It's the most important field for connecting pets to their owners.
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // This must match the model name you used for the user model ('user')
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  breed: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    required: true,
    enum: ['Male', 'Female'], // Ensures only these two values are accepted
  },
  dateOfBirth: {
    type: Date,
    required: true,
  },
  color: {
    type: String,
    default: '',
  },
  height: { // Stored in centimeters
    type: Number,
    default: 0,
  },
  weight: { // Stored in kilograms
    type: Number,
    default: 0,
  },
  profileImageUrl: {
    type: String,
    default: '',
  },
  // An array of health records using the schema defined above.
  healthRecords: [healthRecordSchema],

}, { timestamps: true }); // Automatically adds createdAt and updatedAt fields

const petModel = mongoose.models.pet || mongoose.model('pet', petSchema);

export default petModel;
