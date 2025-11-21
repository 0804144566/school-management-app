const express = require('express');
const router = express.Router();
const Grade = require('../models/Grade');
const { protect } = require('../middleware/authMiddleware');

// All routes in this file are protected
router.use(protect);

// @route   GET /api/grades
// @desc    Get all grades, optionally filter by student
// @access  Private
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.studentId) {
      filter.student = req.query.studentId;
    }
    const grades = await Grade.find(filter).populate('student', 'name gradeLevel'); // Populate student info
    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/grades
// @desc    Add a new grade
// @access  Private
router.post('/', async (req, res) => {
  const { studentId, subject, score, date } = req.body;
  try {
    const grade = new Grade({ student: studentId, subject, score, date });
    const createdGrade = await grade.save();
    res.status(201).json(createdGrade);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   PUT /api/grades/:id
// @desc    Update a grade
// @access  Private
router.put('/:id', async (req, res) => {
  const { studentId, subject, score, date } = req.body;
  try {
    const grade = await Grade.findById(req.params.id);
    if (grade) {
      grade.student = studentId || grade.student;
      grade.subject = subject || grade.subject;
      grade.score = score !== undefined ? score : grade.score;
      grade.date = date || grade.date;
      const updatedGrade = await grade.save();
      res.json(updatedGrade);
    } else {
      res.status(404).json({ message: 'Grade not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/grades/:id
// @desc    Delete a grade
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    const grade = await Grade.findByIdAndDelete(req.params.id);
    if (grade) {
      res.json({ message: 'Grade removed' });
    } else {
      res.status(404).json({ message: 'Grade not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;