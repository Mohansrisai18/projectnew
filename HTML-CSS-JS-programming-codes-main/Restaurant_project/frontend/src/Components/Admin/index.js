import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './index.css';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setErrorMsg('⚠️ Please fill in both fields');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        setErrorMsg('');
        navigate('./AddRestaurant'); // Redirect after successful login
      } else {
        setErrorMsg(data.message || '❌ Login failed. Please try again.');
      }
    } catch (error) {
      console.error('Login error:', error);
      setErrorMsg('❌ Server error. Please try again later.');
    }
  };

  return (
    <div className="admin-back">
      <h1 className="admin-heading">Admin Login</h1>
      <div className="admin-form">
        <form onSubmit={handleSubmit}>
          <div className="admin-login">
            <label htmlFor="email" className="username">Email:</label>
            <input
              type="email"
              id="email"
              className="input_username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <br /><br />
            <label htmlFor="pass" className="username">Password:</label>
            <input
              type="password"
              id="pass"
              className="input_username"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <br /><br />
            <input type="submit" value="Login" className="admin-button" />
            <Link to="/admin-signup">
              <button type="button" className="admin-button">Add new Admin</button>
            </Link>
            {errorMsg && <p className="error-message">{errorMsg}</p>}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
