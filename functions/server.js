// backend/server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path'); // Node.js path module
const connectDB = require('./config/db');
const serverless = require('serverless-http');

// Load environment variables 
dotenv.config({ path: path.resolve(__dirname, './.env') });

// Connect to database 
connectDB();

const app = express();

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Body parser for JSON data

const router = express.Router();
// API Routes
router.use('/auth', require('./routes/auth'));
router.use('/students', require('./routes/students'));
router.use('/grades', require('./routes/grades'));
router.use('/attendance', require('./routes/attendance'));
router.use('/teacheractivities', require('./routes/teacherActivities'));
router.use('/assignments', require('./routes/assignments'));

const basePath = process.env.NODE_ENV === 'production'
  ? '/.netlify/functions/server'
  : '/api';
app.use(basePath, router);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports.handler = serverless(app);