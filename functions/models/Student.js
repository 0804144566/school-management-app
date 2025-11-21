// backend/models/Student.js
const mongoose = require('mongoose');

const studentSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    gradeLevel: { type: String, required: true },
    profilePictureUrl: { type: String }, // Optional URL for student's profile picture
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields
  }
);

const Student = mongoose.model('Student', studentSchema);
module.exports = Student;