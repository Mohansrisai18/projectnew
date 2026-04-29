import React from "react";
import "./index.css";

const WhyChooseUs=()=> {
  return (
    <div className="wcu_section">
      <div className="wcu_container">
        <h1 className="wcu_head">Why Choose Us</h1>
        <p className="wcu_description">
          We prioritize customers first, delivering what they expect with comfort and quality.
        </p>

        <div className="wcu_cards">
          <div className="wcu_card">
            <img
              src="https://cdn-icons-png.freepik.com/256/11644/11644980.png?ga=GA1.1.1910768974.1722428793&semt=ais_hybrid"
              className="wcu_image"
              alt="Food Service"
            />
            <h2 className="wuc_card_head">Food Service</h2>
            <p className="wuc_description">
              We prepare organic and classic recipes of famous food items with better taste.
            </p>
          </div>

          <div className="wcu_card">
            <img
              src="https://cdn-icons-png.freepik.com/128/2427/2427890.png"
              className="wcu_image"
              alt="Fresh Fruits"
            />
            <h2 className="wuc_card_head">Fresh Fruits</h2>
            <p className="wuc_description">
              Fresh fruits are available to serve you affordably and as per your preferences, including juice.
            </p>
          </div>

          <div className="wcu_card">
            <a href="healthyfood,payment,thanks.html">
              <img
                src="https://cdn-icons-png.freepik.com/256/12312/12312666.png?uid=R157583499&ga=GA1.1.1910768974.1722428793&semt=ais_hybrid"
                className="wcu_image"
                alt="Special Offer"
              />
            </a>
            <h2 className="wuc_card_head">Special Offer</h2>
            <p className="wuc_description">
              Get flat <span className="offers">50% OFF</span> on items above ₹1999.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WhyChooseUs;
