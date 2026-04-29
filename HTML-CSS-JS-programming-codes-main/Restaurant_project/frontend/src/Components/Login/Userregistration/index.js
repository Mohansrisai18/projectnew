import React, { useState } from 'react';
import './index.css';

const Register = () => {
  const [formData, setFormData] = useState({
    f_name: '',
    phone: '',
    email: '',
    pws: '',
    c_pws: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.pws !== formData.c_pws) {
      alert("Passwords do not match");
      return;
    }

    try {
      // Log data being sent
      console.log("Sending registration data:", formData);

     const response = await fetch('http://localhost:5000/api/user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          f_name: formData.f_name,
          phone: formData.phone,
          email: formData.email,
          password: formData.pws, // match backend field name
        }),
      });

      const data = await response.json();
      console.log("Response from server:", data);

      if (response.ok) {
        alert('✅ Registration successful!');
        // Redirect or clear form
      } else {
        alert(data.message || '❌ Registration failed.');
      }
    } catch (error) {
      console.error('Fetch error:', error);
      alert('⚠️ An error occurred during registration. Check if backend is running.');
    }
  };

  return (
    <div className="reg_background_container d-flex justify-content-center pb-5 pt-5">
      <div className="reg_heading">
        <p>
          Create Account.<span className="reg_subheading"> New User?</span>
        </p>
      </div>

      <div className="p-3">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="firstandlast" className="reg_label">First and Last Name:</label>
            <input
              type="text"
              id="firstandlast"
              name="f_name"
              className="form-control input_space"
              value={formData.f_name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="phone_number" className="reg_label">Phone:</label>
            <input
              type="text"
              id="phone_number"
              name="phone"
              className="form-control input_space"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="Email" className="reg_label">Email:</label>
            <input
              type="email"
              id="Email"
              name="email"
              className="form-control input_space"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="margin_set">
            <label htmlFor="password" className="reg_label">Set Password:</label>
            <input
              type="password"
              id="password"
              name="pws"
              className="form-control input_space"
              value={formData.pws}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="confirmpassword" className="reg_label">Confirm Password:</label>
            <input
              type="password"
              id="confirmpassword"
              name="c_pws"
              className="form-control input_space"
              value={formData.c_pws}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3 text-center">
            <input type="submit" className="btn btn-primary reg_button" value="Submit" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
