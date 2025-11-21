// backend/models/TeacherActivity.js
const mongoose = require('mongoose');

const teacherActivitySchema = mongoose.Schema(
  {
    teacherId: { type: String, required: true }, // Assuming teacherId is a simple string for now (e.g., 'docente')
    date: { type: String, required: true }, // YYYY-MM-DD
    timeBlock: { type: String, required: true }, // Corresponds to TimeBlock enum
    activity: { type: String, required: true },
    checked: { type: Boolean, default: false },
    imageUrl: { type: String }, // Optional URL for an image related to the activity (Base64)
  },
  {
    timestamps: true,
  }
);

const TeacherActivity = mongoose.model('TeacherActivity', teacherActivitySchema);
module.exports = TeacherActivity;