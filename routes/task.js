const express = require('express');
const { authenticateParent } = require('../service/authService');
const taskController = require('../controllers/taskController');
const router = express.Router();

router.post('/', authenticateParent, taskController.create);
router.get('/', authenticateParent, taskController.list);
router.post('/complete', taskController.complete);

module.exports = router;
