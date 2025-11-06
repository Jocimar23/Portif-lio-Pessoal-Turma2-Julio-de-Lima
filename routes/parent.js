const express = require('express');
const { authenticateParent } = require('../service/authService');
const parentController = require('../controllers/parentController');
const router = express.Router();

router.post('/register', parentController.register);
router.get('/', authenticateParent, parentController.list);
router.get('/:id', authenticateParent, parentController.get);

module.exports = router;
