const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const { protect } = require('../middleware/authMiddleware');

// All routes in this file are protected
router.use(protect);

// @route   GET /api/students
// @desc    Get all students
// @access  Private
router.get('/', async (req, res) => {
  try {
    const students = await Student.find({});
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/students
// @desc    Add a new student
// @access  Private
router.post('/', async (req, res) => {
  const { name, gradeLevel, profilePictureUrl } = req.body;
  try {
    const student = new Student({ name, gradeLevel, profilePictureUrl });
    const createdStudent = await student.save();
    res.status(201).json(createdStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   PUT /api/students/:id
// @desc    Update a student
// @access  Private
router.put('/:id', async (req, res) => {
  const { name, gradeLevel, profilePictureUrl } = req.body;
  try {
    const student = await Student.findById(req.params.id);
    if (student) {
      student.name = name || student.name;
      student.gradeLevel = gradeLevel || student.gradeLevel;
      student.profilePictureUrl = profilePictureUrl !== undefined ? profilePictureUrl : student.profilePictureUrl; // Allow setting to undefined
      const updatedStudent = await student.save();
      res.json(updatedStudent);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/students/:id
// @desc    Delete a student
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (student) {
      res.json({ message: 'Student removed' });
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;