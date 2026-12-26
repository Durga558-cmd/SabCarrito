
import { useParams, Link } from 'react-router-dom';
import productsData from '../productsData';
import { useCart } from '../CartContext';

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = productsData.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="product-details-page">
        <h2>Product Not Found</h2>
        <Link to="/products" className="product-back-btn">
          ← Back to Products
        </Link>
      </div>
    );
  }

  return (
    <section className="product-details-page">

      <Link to="/products" className="product-back-btn">
        ← Back to Products
      </Link>

      <div className="product-details-container">

        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">

          <p className="product-details-category">
            {product.category}
          </p>

          <h1>{product.name}</h1>

          <p className="product-details-description">
            {product.description}
          </p>

          <h2 className="product-details-price">
            ₹{product.price}
          </h2>

          <button
            className="product-details-cart-btn"
            onClick={() =>
              addToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                type: 'product'
              })
            }
          >
            Add to Cart 🛒
          </button>

          <p className="product-details-note">
            ✓ Easy ordering &nbsp; ✓ Cash on Delivery
          </p>

        </div>

      </div>
    </section>
  );
}

export default ProductDetails;
