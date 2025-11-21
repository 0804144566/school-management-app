// backend/models/Grade.js
const mongoose = require('mongoose');

const gradeSchema = mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Student', // Reference to the Student model
    },
    subject: { type: String, required: true },
    score: { type: Number, required: true, min: 0, max: 10 },
    date: { type: String, required: true }, // YYYY-MM-DD format
  },
  {
    timestamps: true,
  }
);

const Grade = mongoose.model('Grade', gradeSchema);
module.exports = Grade;