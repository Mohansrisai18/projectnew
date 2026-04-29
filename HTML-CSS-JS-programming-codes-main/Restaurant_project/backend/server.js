const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path=require('path');
require('dotenv').config();

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());

const MONGO_URL = "mongodb+srv://rajeshwarareddy85:04Y77zRji5UsJzY3@restaurant-cluster0.tqudtps.mongodb.net/restaurantDB?retryWrites=true&w=majority&appName=Restaurant-Cluster0";

const userRoutes = require('./model/User/user.routes');
const adminRoutes = require('./model/Admin/admin.routes');
const restaurantRoutes = require('./model/restaurantAdding/restaurant.route');

mongoose
  .connect(MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));


app.use('/api', restaurantRoutes);

app.use('/api', userRoutes);
app.use('/api/admin', adminRoutes); 
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
