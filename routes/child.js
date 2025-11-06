const express = require('express');
const { authenticateChild } = require('../service/authService');
const childController = require('../controllers/childController');
const router = express.Router();

router.post('/register', childController.register);
router.get('/', authenticateChild, childController.list);
router.get('/:id', authenticateChild, childController.get);
router.get('/:id/progress', authenticateChild, childController.progress);

module.exports = router;
