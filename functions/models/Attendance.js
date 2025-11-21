// backend/models/Attendance.js
const mongoose = require('mongoose');

const attendanceSchema = mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Student', // Reference to the Student model
    },
    date: { type: String, required: true }, // YYYY-MM-DD format
    status: {
      type: String,
      required: true,
      enum: ['Presente', 'Ausente', 'Tardanza'], // Corresponds to AttendanceStatus
    },
  },
  {
    timestamps: true,
  }
);

const Attendance = mongoose.model('Attendance', attendanceSchema);
module.exports = Attendance;