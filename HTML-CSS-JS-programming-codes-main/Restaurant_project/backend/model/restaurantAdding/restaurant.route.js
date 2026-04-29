const express = require('express');
const router = express.Router();
const restaurantController = require('./restaurant.controller');
const multer = require('multer');
const path = require('path');

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // create "uploads" folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// Route to add restaurant
router.post(
  '/restaurants',
  upload.fields([
    { name: 'logo', maxCount: 1 },
    { name: 'outlook', maxCount: 1 },
    { name: 'tables', maxCount: 10 },
  ]),
  restaurantController.addRestaurant
);

module.exports = router;
