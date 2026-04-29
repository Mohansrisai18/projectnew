const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: String,
  address: String,
  logoUrl: String,
  outlookImageUrl: String,
  tableImages: [String],
});

module.exports = mongoose.model('Restaurant', restaurantSchema);
