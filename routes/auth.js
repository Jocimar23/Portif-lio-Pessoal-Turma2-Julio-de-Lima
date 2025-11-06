const express = require('express');
const authController = require('../controllers/authController');
const router = express.Router();

router.post('/login/parent', authController.loginParent);
router.post('/login/child', authController.loginChild);

module.exports = router;
