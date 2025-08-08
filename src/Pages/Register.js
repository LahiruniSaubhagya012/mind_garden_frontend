import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './register.css';
import background from '../assets/bg.jpg';
import fairy2 from '../assets/fairy2.png';

function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', formData);
      navigate('/login');
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert('Registration failed');
    }
  };

  return (
    <div
    className="register-container"
    style={{
      backgroundImage: `url(${background})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      minHeight: '100vh',
      width: '100vw',
      color: '#fff'
    }}
  >

    <img src={fairy2} alt="Fairy 2" className="fairy fairy-right" />
    <form className="register-form" onSubmit={handleSubmit}>
      <h2>Register</h2>
      <div className="form-group"><input name="name" onChange={handleChange} placeholder="Name" required /></div>
      <div className="form-group"><input name="email" onChange={handleChange} placeholder="Email" required /></div>
      <div className="form-group"><input name="password" type="password" onChange={handleChange} placeholder="Password" required /></div>

      <button type="submit">Register</button>
    </form>
  </div>
  );
};

export default Register;