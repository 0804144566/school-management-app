const express = require('express');
const router = express.Router();
const { importData, destroyData } = require('../data/seed'); // Assuming seed.js exports these functions
const { protect } = require('../middleware/authMiddleware');

// All routes in this file are protected
router.use(protect);

// @route   POST /api/data/reset
// @desc    Clear all data in the database
// @access  Private
router.post('/reset', async (req, res) => {
  try {
    await destroyData(); // Call the destroy function from seed.js
    res.json({ message: 'Database reset successfully!' });
  } catch (error) {
    console.error('Error during database reset:', error);
    res.status(500).json({ message: 'Failed to reset database', error: error.message });
  }
});

// @route   POST /api/data/seed
// @desc    Import mock data into the database
// @access  Private
router.post('/seed', async (req, res) => {
  try {
    await importData(); // Call the import function from seed.js
    res.json({ message: 'Database seeded successfully!' });
  } catch (error) {
    console.error('Error during database seeding:', error);
    res.status(500).json({ message: 'Failed to seed database', error: error.message });
  }
});

module.exports = router;