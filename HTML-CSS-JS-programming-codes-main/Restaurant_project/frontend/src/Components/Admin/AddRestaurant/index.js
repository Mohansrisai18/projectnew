import React, { useState } from "react";
import axios from "axios";
import "./index.css";

const RestaurantAdd = () => {
  const [restaurants, setRestaurants] = useState([]);

  const handleAddRestaurant = async () => {
    const formData = new FormData();
    
    const name = document.getElementById("name").value;
    const address = document.getElementById("address").value;
    const logo = document.getElementById("logo").files[0];
    const outlook = document.getElementById("outlook").files[0];
    const tables = document.getElementById("tables").files;

    // Append text fields
    formData.append("name", name);
    formData.append("address", address);
    
    // Append image files
    formData.append("logo", logo);
    formData.append("outlook", outlook);

    for (let i = 0; i < tables.length; i++) {
      formData.append("tables", tables[i]);
    }

    try {
      const res = await axios.post("http://localhost:5000/api/restaurants", formData);
      setRestaurants([...restaurants, res.data]);
      alert("Restaurant added successfully!");

      // Reset form
      document.getElementById("restaurant-form").reset();
    } catch (error) {
      console.error("Error uploading restaurant:", error);
      alert("Failed to add restaurant");
    }
  };

  return (
    <div>
      <div className="restaurant-container">
        <h1 className="title">Add New Restaurant</h1>
        <form id="restaurant-form" className="form-group">
          <input className="input-field" type="text" placeholder="Restaurant Name" id="name" required />
          <textarea className="input-field textarea" placeholder="Restaurant Address" id="address" required></textarea>

          <label>Upload Logo Image:</label>
          <input className="input-field" type="file" accept="image/*" id="logo" required />

          <label>Upload Outlook Image:</label>
          <input className="input-field" type="file" accept="image/*" id="outlook" required />

          <label>Upload Table Images:</label>
          <input className="input-field" type="file" accept="image/*" id="tables" multiple required />

          <button className="submit-btn" type="button" onClick={handleAddRestaurant}>
            Add Restaurant
          </button>
        </form>
      </div>
    </div>
  );
};

export default RestaurantAdd;
