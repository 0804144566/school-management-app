const express = require('express');
const router = express.Router();
const TeacherActivity = require('../models/TeacherActivity');
const { protect } = require('../middleware/authMiddleware');

// All routes in this file are protected
router.use(protect);

// @route   GET /api/teacheractivities
// @desc    Get all teacher activities, optionally filter by teacherId and date
// @access  Private
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.teacherId) {
      filter.teacherId = req.query.teacherId;
    }
    if (req.query.date) {
      filter.date = req.query.date;
    }
    const activities = await TeacherActivity.find(filter);
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/teacheractivities
// @desc    Add a new teacher activity
// @access  Private
router.post('/', async (req, res) => {
  const { teacherId, date, timeBlock, activity, checked, imageUrl } = req.body;
  try {
    const newActivity = new TeacherActivity({ teacherId, date, timeBlock, activity, checked, imageUrl });
    const createdActivity = await newActivity.save();
    res.status(201).json(createdActivity);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   PUT /api/teacheractivities/:id
// @desc    Update a teacher activity
// @access  Private
router.put('/:id', async (req, res) => {
  const { teacherId, date, timeBlock, activity, checked, imageUrl } = req.body;
  try {
    const updatedFields = { teacherId, date, timeBlock, activity, checked, imageUrl };
    const teacherActivity = await TeacherActivity.findByIdAndUpdate(req.params.id, updatedFields, { new: true, runValidators: true }); // { new: true } returns the updated doc
    if (teacherActivity) {
      res.json(teacherActivity);
    } else {
      res.status(404).json({ message: 'Teacher activity not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/teacheractivities/:id
// @desc    Delete a teacher activity
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    const teacherActivity = await TeacherActivity.findByIdAndDelete(req.params.id);
    if (teacherActivity) {
      res.json({ message: 'Teacher activity removed' });
    } else {
      res.status(404).json({ message: 'Teacher activity not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;