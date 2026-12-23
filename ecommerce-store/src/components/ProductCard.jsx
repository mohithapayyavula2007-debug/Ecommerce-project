import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} />
      </Link>

      <h3>{product.title}</h3>
      <p className="category">{product.category}</p>
      <p className="price">${product.price}</p>

      <div className="card-buttons">
        <Link to={`/product/${product.id}`} className="details-btn">
          View Details
        </Link>

        <button
          className="add-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;