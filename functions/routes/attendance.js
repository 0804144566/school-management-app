const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const { protect } = require('../middleware/authMiddleware');

// All routes in this file are protected
router.use(protect);

// @route   GET /api/attendance
// @desc    Get all attendance records, optionally filter by student and/or date
// @access  Private
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.studentId) {
      filter.student = req.query.studentId;
    }
    if (req.query.date) {
        filter.date = req.query.date;
    }
    const attendance = await Attendance.find(filter).populate('student', 'name gradeLevel');
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/attendance
// @desc    Add a new attendance record
// @access  Private
router.post('/', async (req, res) => {
  const { studentId, date, status } = req.body;
  try {
    // Check for existing record for the same student on the same date
    let existingRecord = await Attendance.findOne({ student: studentId, date });

    if (existingRecord) {
      existingRecord.status = status;
      const updatedRecord = await existingRecord.save();
      return res.json(updatedRecord); // Return updated record
    } else {
      const attendance = new Attendance({ student: studentId, date, status });
      const createdAttendance = await attendance.save();
      res.status(201).json(createdAttendance);
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   PUT /api/attendance/:id
// @desc    Update an attendance record
// @access  Private
router.put('/:id', async (req, res) => {
  const { studentId, date, status } = req.body;
  try {
    const attendance = await Attendance.findById(req.params.id);
    if (attendance) {
      attendance.student = studentId || attendance.student;
      attendance.date = date || attendance.date;
      attendance.status = status || attendance.status;
      const updatedAttendance = await attendance.save();
      res.json(updatedAttendance);
    } else {
      res.status(404).json({ message: 'Attendance record not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/attendance/:id
// @desc    Delete an attendance record
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndDelete(req.params.id);
    if (attendance) {
      res.json({ message: 'Attendance record removed' });
    } else {
      res.status(404).json({ message: 'Attendance record not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;