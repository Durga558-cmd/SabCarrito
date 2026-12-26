
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';
import { getProducts } from '../api';

import handbag from '../assets/products/handbag.jpeg';
import headphones from '../assets/products/headphones.jpeg';
import perfume from '../assets/products/perfume.jpeg';
import lamp from '../assets/products/lamp.jpeg';
import sneakers from '../assets/products/sneakers.jpeg';
import smartWatch from '../assets/products/smart-watch.jpeg';

const productImages = {
  'handbag.jpeg': handbag,
  'headphones.jpeg': headphones,
  'perfume.jpeg': perfume,
  'lamp.jpeg': lamp,
  'sneakers.jpeg': sneakers,
  'smart-watch.jpeg': smartWatch,
};

function Products() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('');

  const categories = [
    'All',
    'Fashion',
    'Electronics',
    'Beauty',
    'Home & Living',
  ];

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
        setError('');
      } catch (err) {
        console.error('Product loading error:', err);
        setError('Unable to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === 'low') {
    filteredProducts.sort((a, b) => Number(a.price) - Number(b.price));
  } else if (sort === 'high') {
    filteredProducts.sort((a, b) => Number(b.price) - Number(a.price));
  }

  if (loading) {
    return (
      <section className="products-page">
        <h1>Explore Our Products</h1>
        <p>Loading products...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="products-page">
        <h1>Explore Our Products</h1>
        <p className="no-products">{error}</p>
      </section>
    );
  }

  return (
    <section className="products-page">
      <h1>Explore Our Products</h1>
      <p>Discover quality products at great prices.</p>

      <div className="product-filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              className="product-card"
              key={product.id}
              onClick={() => navigate(`/products/${product.id}`)}
            >
              <div className="product-placeholder">
                <img
                  src={productImages[product.image] || ''}
                  alt={product.name}
                />
              </div>

              <div className="product-info">
                <p className="product-category">
                  {product.category}
                </p>

                <h3>{product.name}</h3>

                <p className="product-price">
                  ₹{Number(product.price).toLocaleString('en-IN')}
                </p>

                <button
                  className="add-cart-btn"
                  onClick={(e) => {
                    e.stopPropagation();

                    addToCart({
                      id: product.id,
                      name: product.name,
                      price: Number(product.price),
                      type: 'product',
                    });
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-products">No products found.</p>
        )}
      </div>
    </section>
  );
}

export default Products;
