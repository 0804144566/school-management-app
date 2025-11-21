const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');
const { protect } = require('../middleware/authMiddleware');

// All routes in this file are protected
router.use(protect);

// @route   GET /api/assignments
// @desc    Get all assignments, optionally filter by student
// @access  Private
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.studentId) {
      filter.student = req.query.studentId;
    }
    const assignments = await Assignment.find(filter).populate('student', 'name gradeLevel');
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/assignments
// @desc    Add a new assignment
// @access  Private
router.post('/', async (req, res) => {
  const { studentId, subject, type, description, score, dueDate, submittedDate, isSubmitted, isGraded } = req.body;
  try {
    const newAssignment = new Assignment({
      student: studentId, subject, type, description, score, dueDate, submittedDate, isSubmitted, isGraded
    });
    const createdAssignment = await newAssignment.save();
    res.status(201).json(createdAssignment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   PUT /api/assignments/:id
// @desc    Update an assignment
// @access  Private
router.put('/:id', async (req, res) => {
  const { studentId, subject, type, description, score, dueDate, submittedDate, isSubmitted, isGraded } = req.body;
  try {
    const updatedFields = {
      student: studentId, subject, type, description, score, dueDate, submittedDate, isSubmitted, isGraded
    };
    const assignment = await Assignment.findByIdAndUpdate(req.params.id, updatedFields, { new: true, runValidators: true });
    if (assignment) {
      res.json(assignment);
    } else {
      res.status(404).json({ message: 'Assignment not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/assignments/:id
// @desc    Delete an assignment
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    const assignment = await Assignment.findByIdAndDelete(req.params.id);
    if (assignment) {
      res.json({ message: 'Assignment removed' });
    } else {
      res.status(404).json({ message: 'Assignment not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;