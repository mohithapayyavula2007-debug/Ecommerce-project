import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => {
        if (!data) throw new Error("Product not found");
        setProduct(data);
      })
      .catch(() => setError("Unable to load product."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading product...</p>;

  if (error || !product) {
    return <p>{error || "Product not found."}</p>;
  }

  return (
    <main className="product-details">
      <Link to="/">← Back to Home</Link>

      <div className="details-container">
        <img src={product.image} alt={product.title} />

        <div>
          <h1>{product.title}</h1>
          <p className="category">{product.category}</p>
          <p>{product.description}</p>
          <p className="price">${product.price}</p>

          <button
            className="add-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;