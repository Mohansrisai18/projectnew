import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './index.css';

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/restaurants')
      .then((res) => {
        setRestaurants(res.data);
      })
      .catch((err) => {
        console.error('Error fetching restaurants:', err);
      });
  }, []);

  return (
    <div className="restaurant-list-page">
      <h1>Available Restaurants</h1>
      <div className="restaurant-list">
        {restaurants.map((restaurant) => (
          <div className="restaurant-card" key={restaurant._id}>
            <img
              src={`http://localhost:5000/${restaurant.logo}`} // Assuming logo = 'uploads/logo123.png'
              alt={`${restaurant.name} logo`}
              className="logo"
            />
            <div className="restaurant-details">
              <h2 className="restaurant-name">{restaurant.name}</h2>
              <p className="rating">⭐ {restaurant.rating} / 5</p>
              <p className="offer">{restaurant.offer}</p>
              <img
                src={`http://localhost:5000/${restaurant.outlookImage}`} // Assuming outlookImage = 'uploads/outlook123.png'
                alt="Outlook"
                className="outlook-img"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantList;
