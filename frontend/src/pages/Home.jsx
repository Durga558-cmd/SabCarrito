import productsImage from '../assets/products.jpeg'
import restaurantsImage from '../assets/restaurants.jpeg'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="home-page">

      {/* Animated Background */}
      <div className="ambient-background" aria-hidden="true">
        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>
        <div className="glow glow-three"></div>
      </div>

      {/* Homepage Content */}
      <section className="home-content">

        <div className="home-badge">
          <span className="badge-dot"></span>
          YOUR EVERYDAY MARKETPLACE
        </div>

        <p className="home-tagline">
          WELCOME TO SAB&CARRITO
        </p>

        <h1>
          Everything you love,
          <br />
          <span>all in one place.</span>
        </h1>

        <p className="home-description">
          From everyday essentials to delicious meals,
          discover a world of shopping and food in one place.
        </p>

        {/* Hero Actions */}
        <div className="home-actions">
          <Link to="/products" className="home-primary-btn">
            Start Shopping →
          </Link>

          <Link to="/restaurants" className="home-secondary-btn">
            Explore Restaurants
          </Link>
        </div>

        {/* Main Choices */}
        <div className="choice-container">

          {/* Products Card */}
          <Link to="/products" className="choice-card product-choice">

            <div className="choice-image">
              <img src={productsImage} alt="Premium shopping products" />
              <span className="choice-arrow">↗</span>
            </div>

            <div className="choice-info">
              <p className="choice-label">SHOP YOUR FAVOURITES</p>
              <h2>Explore Products</h2>
              <p>
                Discover quality products across
                fashion, electronics, beauty and more.
              </p>
              <span className="choice-link">
                Start Shopping →
              </span>
            </div>

          </Link>

          {/* Restaurants Card */}
          <Link to="/restaurants" className="choice-card restaurant-choice">

            <div className="choice-image">
              <img src={restaurantsImage} alt="Delicious restaurant food" />
              <span className="choice-arrow">↗</span>
            </div>

            <div className="choice-info">
              <p className="choice-label">DISCOVER GREAT TASTE</p>
              <h2>Explore Restaurants</h2>
              <p>
                Find your favourite restaurants,
                explore cuisines and discover delicious meals.
              </p>
              <span className="choice-link">
                Explore Food →
              </span>
            </div>

          </Link>

        </div>

        <p className="home-footer-text">
          ONE DESTINATION. ENDLESS POSSIBILITIES.
        </p>

      </section>
    </main>
  )
}

export default Home