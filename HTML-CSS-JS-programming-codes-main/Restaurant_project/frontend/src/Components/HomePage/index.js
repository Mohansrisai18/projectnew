import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './navbar';
import './index.css';

class Homepage extends Component {
  render() {
    return (
      <div className="banner-container">
        <Navbar />
        <div
          className="banner-content"
          style={{
            backgroundImage:
              'url("https://img.freepik.com/free-photo/blurred-restaurant-with-many-lights_1203-627.jpg?t=st=1722432730~exp=1722436330~hmac=ada0819a8414c7aba81b6a56638ea113e34a440d879919120a0ebe57b792e89b&w=900")',
          }}
        >
          <div className="container">
            <h1 className="banner-heading">
              Get Comfortable Table At Anytime
            </h1>
            <h2 className="banner-caption">
              Get Food Fastest Way
            </h2>
            <div className="banner-buttons">
              <Link to="/explore-menu">
                <button className="banner-button">
                  Order Now
                </button>
              </Link>
              <Link to="/book">
                <button className="banner-button">
                  Book Now
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Homepage;