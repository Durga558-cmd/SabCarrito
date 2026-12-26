
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCart } from '../CartContext';
import { getRestaurants } from '../api';

import spiceGarden from '../assets/restaurants/spice-garden.jpg';
import dragonWok from '../assets/restaurants/dragon-wok.jpeg';
import bellaItalia from '../assets/restaurants/bella-italia.jpeg';
import burgerHouse from '../assets/restaurants/burger-house.jpeg';
import sweetTreats from '../assets/restaurants/sweet-treats.jpeg';
import southSpice from '../assets/restaurants/south-spice.jpeg';

const restaurantImages = {
  'spice-garden.jpg': spiceGarden,
  'dragon-wok.jpeg': dragonWok,
  'bella-italia.jpeg': bellaItalia,
  'burger-house.jpeg': burgerHouse,
  'sweet-treats.jpeg': sweetTreats,
  'south-spice.jpeg': southSpice,
};

function RestaurantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchRestaurant() {
      try {
        const restaurants = await getRestaurants();

        const selectedRestaurant = restaurants.find(
          (item) => item.id === Number(id)
        );

        setRestaurant(selectedRestaurant || null);
      } catch (err) {
        console.error('Restaurant details error:', err);
        setError('Unable to load restaurant details.');
      } finally {
        setLoading(false);
      }
    }

    fetchRestaurant();
  }, [id]);

  if (loading) {
    return (
      <section className="restaurant-details-page">
        <h2>Loading restaurant details...</h2>
      </section>
    );
  }

  if (error) {
    return (
      <section className="restaurant-details-page">
        <h2>{error}</h2>
        <button onClick={() => navigate('/restaurants')}>
          Back to Restaurants
        </button>
      </section>
    );
  }

  if (!restaurant) {
    return (
      <div className="restaurant-details-page">
        <h2>Restaurant not found</h2>
        <button onClick={() => navigate('/restaurants')}>
          Back to Restaurants
        </button>
      </div>
    );
  }

  return (
    <section className="restaurant-details-page">
      <button
        className="back-btn"
        onClick={() => navigate('/restaurants')}
      >
        ← Back to Restaurants
      </button>

      <div className="restaurant-details-header">
        <img
          src={restaurantImages[restaurant.image] || ''}
          alt={restaurant.name}
        />

        <div>
          <h1>{restaurant.name}</h1>
          <p>{restaurant.cuisine}</p>
          <p>⭐ {restaurant.rating}</p>
          <p>🕒 {restaurant.delivery_time}</p>
        </div>
      </div>

      <h2>Explore Our Menu</h2>

      <div className="menu-grid">
        {restaurant.menu_items?.length > 0 ? (
          restaurant.menu_items.map((item) => (
            <div className="menu-card" key={item.id}>
              <h3>{item.name}</h3>
              <p>₹{Number(item.price).toLocaleString('en-IN')}</p>

              <button
                onClick={() =>
                  addToCart({
                    id: item.id,
                    name: item.name,
                    price: Number(item.price),
                    type: 'food',
                    restaurantId: restaurant.id,
                  })
                }
              >
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p>No menu items available.</p>
        )}
      </div>
    </section>
  );
}

export default RestaurantDetails;
