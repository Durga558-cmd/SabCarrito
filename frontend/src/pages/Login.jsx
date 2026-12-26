
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../api';
import logo from '../assets/sabcarrito-logo.png';
import './Login.css';

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError('');
    setMessage('');
    setLoading(true);

    try {
      const result = await loginUser({
        email: email.trim(),
        password: password,
      });

      sessionStorage.setItem('authToken', result.token);
      sessionStorage.setItem(
        'loggedInUser',
        JSON.stringify(result.user)
      );
      window.dispatchEvent(new Event('authChanged'));

      setMessage(result.message);

      setTimeout(() => {
        navigate('/');
      }, 1500);

    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="login-page">

      <div className="login-container">

        <div className="login-welcome">

          <div className="login-brand-row">
            <img
              src={logo}
              alt="Sab&Carrito logo"
              className="login-brand-logo"
            />

            <span className="login-brand">
              SAB&CARRITO<span>.</span>
            </span>
          </div>

          <p className="login-tag">TASTE MEETS SHOPPING</p>

          <h1>
            Welcome Back,
            <span> We've Missed You!</span>
          </h1>

          <p className="login-description">
            Your favourite products and delicious food are
            just a few clicks away. Sign in and continue
            your Sab&Carrito journey.
          </p>

          <div className="login-features">
            <p>✦ Explore amazing products</p>
            <p>✦ Discover delicious food</p>
            <p>✦ Enjoy convenient shopping</p>
          </div>

        </div>

        <div className="login-form-card">

          <div className="login-heading">
            <p className="login-label">WELCOME BACK</p>

            <h2>Login to Your Account</h2>

            <p>Enter your details to continue.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="login-input-group">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="login-input-group">
              <label>Password</label>

              <div className="login-password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />

                <button
                  type="button"
                  className="show-password-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {error && (
              <p className="signup-error">{error}</p>
            )}

            {message && (
              <p className="signup-success">{message}</p>
            )}

            <button
              type="submit"
              className="login-submit-btn"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login →'}
            </button>

          </form>

          <p className="login-signup-text">
            Don't have an account?
            {' '}
            <Link to="/signup">Create Account</Link>
          </p>

        </div>

      </div>

    </section>
  );
}

export default Login;
