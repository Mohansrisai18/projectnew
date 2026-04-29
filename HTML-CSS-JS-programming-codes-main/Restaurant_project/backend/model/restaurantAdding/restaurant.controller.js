const Restaurant = require('./restaurant.model');

exports.addRestaurant = async (req, res) => {
  try {
    const { name, address } = req.body;
    const logoUrl = req.files['logo'][0].path;
    const outlookImageUrl = req.files['outlook'][0].path;
    const tableImages = req.files['tables'].map(file => file.path);

    const newRestaurant = new Restaurant({
      name,
      address,
      logoUrl,
      outlookImageUrl,
      tableImages,
    });

    const saved = await newRestaurant.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('Error adding restaurant:', err);
    res.status(500).json({ message: 'Server Error' });
  }
};
