const express = require('express');
const router = express.Router();
const userController = require('./user.controller');

// Registration route
router.post('/user', userController.createUser);

// Login route
router.post('/login', userController.loginUser);

module.exports = router;
