
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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

function Restaurants() {
  const navigate = useNavigate();

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [cuisine, setCuisine] = useState('All');

  useEffect(() => {
    async function fetchRestaurants() {
      try {
        const data = await getRestaurants();
        setRestaurants(data);
        setError('');
      } catch (err) {
        console.error('Restaurant loading error:', err);
        setError('Unable to load restaurants. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchRestaurants();
  }, []);

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch = restaurant.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCuisine =
      cuisine === 'All' || restaurant.cuisine === cuisine;

    return matchesSearch && matchesCuisine;
  });

  if (loading) {
    return (
      <main className="restaurants-page">
        <section className="restaurants-heading">
          <p className="restaurants-tag">A WORLD OF FLAVOURS</p>
          <h1>Discover Delicious Food.</h1>
          <p>Loading restaurants...</p>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main className="restaurants-page">
        <section className="restaurants-heading">
          <h1>Discover Delicious Food.</h1>
          <p className="no-restaurants">{error}</p>
        </section>
      </main>
    );
  }

  return (
    <main className="restaurants-page">
      <section className="restaurants-heading">
        <p className="restaurants-tag">A WORLD OF FLAVOURS</p>
        <h1>Discover Delicious Food.</h1>
        <p>Find restaurants and explore flavours you'll love.</p>
      </section>

      <section className="restaurants-toolbar">
        <input
          type="text"
          placeholder="Search restaurants..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <section className="restaurants-content">
        <aside className="cuisine-categories">
          <h3>Cuisines</h3>

          {['All', 'Indian', 'Chinese', 'Italian', 'Fast Food', 'Desserts'].map(
            (item) => (
              <button
                key={item}
                className={cuisine === item ? 'active-cuisine' : ''}
                onClick={() => setCuisine(item)}
              >
                {item}
              </button>
            )
          )}
        </aside>

        <div className="restaurants-grid">
          {filteredRestaurants.length > 0 ? (
            filteredRestaurants.map((restaurant) => (
              <article
                className="restaurant-card"
                key={restaurant.id}
                onClick={() => navigate(`/restaurants/${restaurant.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <div className="restaurant-placeholder">
                  <img
                    src={restaurantImages[restaurant.image] || ''}
                    alt={`${restaurant.cuisine} food at ${restaurant.name}`}
                  />
                </div>

                <div className="restaurant-details">
                  <p>{restaurant.cuisine}</p>
                  <h3>{restaurant.name}</h3>

                  <div className="restaurant-info">
                    <span>⭐ {restaurant.rating}</span>
                    <span>🕒 {restaurant.delivery_time}</span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/restaurants/${restaurant.id}`);
                    }}
                  >
                    View Menu →
                  </button>
                </div>
              </article>
            ))
          ) : (
            <p className="no-restaurants">No restaurants found.</p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Restaurants;
