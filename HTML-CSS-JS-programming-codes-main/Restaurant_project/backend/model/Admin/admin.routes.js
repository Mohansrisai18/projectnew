const router = require('express').Router();
const adminController = require('./admin.controller');

// No extra /admin here — it's already prefixed in server.js
router.post('/register', adminController.createAdmin);
router.post('/login', adminController.loginAdmin);

module.exports = router;
