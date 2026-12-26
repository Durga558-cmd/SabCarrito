
import { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation
} from 'react-router-dom';

import Checkout from './pages/Checkout';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Restaurants from './pages/Restaurants';
import RestaurantDetails from './pages/RestaurantDetails';
import Cart from './pages/Cart';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';
import MyOrders from './pages/MyOrders';

import { CartProvider } from './CartContext';
import './App.css';

// Logo image
import logo from './assets/sabcarrito-logo.png';

function AppContent() {
  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem('loggedInUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    function updateUser() {
      const savedUser = sessionStorage.getItem('loggedInUser');
      setUser(savedUser ? JSON.parse(savedUser) : null);
    }

    window.addEventListener('authChanged', updateUser);

    return () => {
      window.removeEventListener('authChanged', updateUser);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  function handleLogout() {
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('loggedInUser');
    setUser(null);
    setMenuOpen(false);
  }

  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">

        <Link to="/" className="logo">
          <img
            src={logo}
            alt="Sab&Carrito logo"
            className="navbar-logo-image"
          />
          <span className="logo-name">
            Sab<span>&</span>Carrito
          </span>
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <div className={`nav-menu ${menuOpen ? 'nav-menu-open' : ''}`}>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/restaurants">Restaurants</Link>
            <Link to="/about">About</Link>
            <Link to="/cart">Cart 🛒</Link>

            {user && (
              <Link to="/my-orders">My Orders</Link>
            )}
          </div>

          <div className="nav-actions">

            {user ? (
              <>
                <span className="welcome-user">
                  Hi, {user.full_name}
                </span>

                <button
                  onClick={handleLogout}
                  className="login-btn"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="login-btn">
                  Login
                </Link>

                <Link to="/signup" className="signup-btn">
                  Sign Up
                </Link>
              </>
            )}

          </div>

        </div>

      </nav>

      {/* Page Navigation */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/restaurants/:id" element={<RestaurantDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/my-orders" element={<MyOrders />} />
      </Routes>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
