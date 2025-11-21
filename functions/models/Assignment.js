// backend/models/Assignment.js
const mongoose = require('mongoose');

const assignmentSchema = mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Student', // Reference to the Student model
    },
    subject: { type: String, required: true },
    type: {
      type: String,
      required: true,
      enum: [
        'Tarea',
        'Trabajo Grupal',
        'Exposición',
        'Revisión de Cuaderno',
        'Revisión de Libro',
        'Revisión de Firmas',
      ], // Corresponds to AssessmentType enum
    },
    description: { type: String, required: true },
    score: { type: Number, min: 0, max: 10, default: null }, // Null if not graded yet
    dueDate: { type: String, required: true }, // YYYY-MM-DD
    submittedDate: { type: String, default: null }, // YYYY-MM-DD, null if not submitted
    isSubmitted: { type: Boolean, default: false },
    isGraded: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

const Assignment = mongoose.model('Assignment', assignmentSchema);
module.exports = Assignment;