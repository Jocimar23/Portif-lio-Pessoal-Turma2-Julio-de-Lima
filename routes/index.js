const express = require('express');
const parentRoutes = require('./parent');
const childRoutes = require('./child');
const taskRoutes = require('./task');
const authRoutes = require('./auth');

const router = express.Router();

router.use('/parents', parentRoutes);
router.use('/children', childRoutes);
router.use('/tasks', taskRoutes);
router.use('/auth', authRoutes);

module.exports = router;
