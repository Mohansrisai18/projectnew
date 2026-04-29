import React, { useState } from 'react';
import './index.css';

const AdminSignup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    adminId: ''
  });

  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/admin/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setIsSuccess(true);
        setMessage('✅ Admin added successfully!');
        setFormData({ name: '', email: '', password: '', phone: '', adminId: '' });
      } else {
        setIsSuccess(false);
        setMessage(`❌ ${data.message || 'Error adding admin'}`);
      }
    } catch (error) {
      console.error('Signup error:', error);
      setIsSuccess(false);
      setMessage('❌ Signup failed. Please try again.');
    }
  };

  return (
    <div className="admin-container">
      <h1 className="title">Add New Admin</h1>
      <form className="form-group" onSubmit={handleSubmit}>
        <input
          className="input-field"
          type="text"
          placeholder="Name"
          id="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          className="input-field"
          type="email"
          placeholder="Email"
          id="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          className="input-field"
          type="password"
          placeholder="Password"
          id="password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <input
          className="input-field"
          type="tel"
          placeholder="Phone Number"
          id="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <input
          className="input-field"
          type="text"
          placeholder="ID"
          id="adminId"
          value={formData.adminId}
          onChange={handleChange}
          required
        />
        <button className="submit-btn" type="submit">Submit</button>
      </form>
      {message && (
        <p className={`message ${isSuccess ? 'success' : 'error'}`}>{message}</p>
      )}
    </div>
  );
};

export default AdminSignup;
