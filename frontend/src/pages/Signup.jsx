
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api';
import logo from '../assets/sabcarrito-logo.png';
import './Signup.css';

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const result = await registerUser({
        full_name: formData.full_name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });

      setMessage(result.message);

      setFormData({
        full_name: '',
        email: '',
        password: '',
        confirmPassword: '',
      });

      setTimeout(() => navigate('/login'), 2000);

    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="signup-page">

      <div className="signup-container">

        <div className="signup-welcome">

          <div className="signup-brand-row">
            <img
              src={logo}
              alt="Sab&Carrito logo"
              className="signup-brand-logo"
            />

            <span className="signup-brand">
              SAB&CARRITO<span>.</span>
            </span>
          </div>

          <p className="signup-tag">TASTE MEETS SHOPPING</p>

          <h1>
            Everything You Love,
            <span> All in One Place.</span>
          </h1>

          <p className="welcome-description">
            Discover amazing products, explore delicious food
            and enjoy a shopping experience made just for you.
          </p>

          <div className="welcome-features">
            <p>✦ Discover quality products</p>
            <p>✦ Explore your favourite restaurants</p>
            <p>✦ Enjoy convenient ordering</p>
          </div>
        </div>

        <div className="signup-form-card">

          <div className="signup-heading">
            <p className="signup-label">GET STARTED</p>
            <h2>Create Your Account</h2>
            <p>Join Sab&Carrito and start exploring!</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="signup-input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="full_name"
                placeholder="Enter your full name"
                value={formData.full_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="signup-input-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="signup-input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="signup-input-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            {error && (
              <p className="signup-error">{error}</p>
            )}

            {message && (
              <p className="signup-success">{message}</p>
            )}

            <button
              type="submit"
              className="signup-submit-btn"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account →'}
            </button>

          </form>

          <p className="signup-login-text">
            Already have an account?
            {' '}
            <Link to="/login">Sign In</Link>
          </p>

        </div>

      </div>

    </section>
  );
}

export default Signup;
