import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { motion } from "motion/react";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const sizes = ["S", "M", "L", "XL"];

  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await fetch(
          `http://localhost:5080/api/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product could not be found.");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="page-status">Loading product...</div>;
  }

  if (error || !product) {
    return (
      <div className="page-status">
        <h2>Product not found</h2>
        <Link to="/shop">Return to shop</Link>
      </div>
    );
  }

  function handleAddToCart() {
    if (!selectedSize) {
      alert("Please select a size first.");
      return;
    }

    addToCart(product, selectedSize, quantity);

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2500);
  }

  return (
    <main className="product-details-page">
      <div className="product-breadcrumb">
        <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> /{" "}
        {product.name}
      </div>

      <div className="product-details-layout">
        <div className="product-details-image">
          <img src={product.imageUrl} alt={product.name} />
        </div>

        <div className="product-details-content">
          <p className="section-label">{product.category}</p>

          <h1>{product.name}</h1>

          <h2 className="details-price">
            R {Number(product.price).toFixed(2)}
          </h2>

          <div className="details-divider"></div>

          <p className="details-description">
            {product.description ||
              "Designed for everyday wear. Built around comfort, simplicity and individual style."}
          </p>

          <div className="size-section">
            <div className="size-heading">
              <span>SELECT SIZE</span>
            </div>

            <div className="size-options">
              {sizes.map((size) => (
                <button
                  key={size}
                  className={selectedSize === size ? "size-btn selected" : "size-btn"}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="quantity-section">
            <label>QUANTITY</label>

            <div className="quantity-control">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                −
              </button>

              <span>{quantity}</span>

              <button onClick={() => setQuantity((q) => q + 1)}>
                +
              </button>
            </div>
          </div>

          <motion.button
            className="details-add-btn"
            whileTap={{ scale: 0.97 }}
            whileHover={{ letterSpacing: "2px" }}
            transition={{ duration: 0.2 }}
            onClick={handleAddToCart}
          >
            {added ? "ADDED TO BAG ✓" : "ADD TO BAG"}
          </motion.button>

          <div className="product-information">
            <div>
              <span>DELIVERY</span>
              <p>Delivery information provided at checkout.</p>
            </div>

            <div>
              <span>RETURNS</span>
              <p>Contact our team for return assistance.</p>
            </div>

            <div>
              <span>PRODUCT</span>
              <p>Designed with the THREADLINE aesthetic in mind.</p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

export default ProductDetails;