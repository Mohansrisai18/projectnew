// Login.js
import React, { useState } from 'react';
import './index.css';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('Login successful!');
        navigate('/ListOfRestaurant'); // ✅ Ensure this route exists in App.js
      } else {
        alert(data.message || 'Invalid credentials');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Login failed. Please try again.');
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('Password updated successfully!');
        setShowForgotPassword(false);
        setNewPassword('');
        setConfirmPassword('');
      } else {
        alert(data.message || 'Password reset failed');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong.');
    }
  };

  return (
    <div className="sign">
      <div className="form_container">
        {!showForgotPassword ? (
          <form onSubmit={handleSubmit}>
            <div className="input">
              <label htmlFor="email" className="username">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="input_username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="input">
              <label htmlFor="password" className="username">Password:</label>
              <input
                type="password"
                id="password"
                name="password"
                required
                className="input_username"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="text-center">
              <input type="submit" value="Sign in" className="login-button" />
              <br />
              <Link to="./Userregistration">New User?</Link>
              <br />
              <button
                type="button"
                className="forgot-password-button"
                onClick={() => setShowForgotPassword(true)}
              >
                Forgot Password?
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleResetPassword}>
            <h3>Reset Password</h3>
            <div className="input">
              <label>Email:</label>
              <input
                type="email"
                className="input_username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="input">
              <label>New Password:</label>
              <input
                type="password"
                className="input_username"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
            <div className="input">
              <label>Confirm Password:</label>
              <input
                type="password"
                className="input_username"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            <div className="text-center">
              <input type="submit" value="Update Password" className="login-button" />
              <button
                type="button"
                className="login-button"
                onClick={() => setShowForgotPassword(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
