
function About() {
  return (
    <section className="about-page">

      {/* Hero Section */}
      <div className="about-hero">
        <p className="about-tag">ABOUT SAB&CARRITO</p>

        <h1>
          Taste Meets <span>Shopping.</span>
        </h1>

        <p className="about-intro">
          One destination for everything you love.
          Discover amazing products and delicious food
          all in one convenient place.
        </p>

        <div className="about-highlight">
          <span>🛍️</span>
          <span>+</span>
          <span>🍽️</span>
        </div>
      </div>

      {/* Features Section */}
      <div className="about-features">

        <div className="about-card product-about-card">
          <div className="about-card-icon">🛍️</div>
          <p className="about-card-tag">SHOP SMARTER</p>
          <h2>Quality Products</h2>
          <p>
            Explore a collection of carefully selected products.
            From everyday essentials to your favourite finds,
            shopping becomes simple and enjoyable.
          </p>
          <div className="about-card-number">01</div>
        </div>

        <div className="about-card food-about-card">
          <div className="about-card-icon">🍽️</div>
          <p className="about-card-tag">EAT HAPPIER</p>
          <h2>Delicious Food</h2>
          <p>
            Discover restaurants, explore exciting menus
            and find delicious meals. Your next favourite
            food experience is just a few clicks away.
          </p>
          <div className="about-card-number">02</div>
        </div>

      </div>

      {/* Why Choose Us */}
      <div className="about-why">
        <p className="about-tag">THE SAB&CARRITO EXPERIENCE</p>
        <h2>Everything You Love, <span>In One Place.</span></h2>

        <div className="about-benefits">
          <div className="about-benefit">
            <span>✨</span>
            <h3>Easy Experience</h3>
            <p>A simple and convenient way to shop and explore food.</p>
          </div>

          <div className="about-benefit">
            <span>💜</span>
            <h3>One Destination</h3>
            <p>Products and restaurant menus together in one platform.</p>
          </div>

          <div className="about-benefit">
            <span>🚀</span>
            <h3>Made for You</h3>
            <p>Enjoy a smooth experience designed around your needs.</p>
          </div>
        </div>
      </div>

      {/* Closing Section */}
      <div className="about-ending">
        <h2>Shop What You Love. <span>Enjoy What You Crave.</span></h2>
        <p>Welcome to Sab&Carrito — where taste meets shopping.</p>
      </div>

    </section>
  )
}

export default About
