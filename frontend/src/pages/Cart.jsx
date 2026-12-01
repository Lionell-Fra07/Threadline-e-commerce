import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  const deliveryFee = cart.length > 0 ? 80 : 0;
  const total = cartTotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <p className="section-label">THREADLINE</p>
          <h1>YOUR BAG IS EMPTY.</h1>
          <p>You haven't added anything to your bag yet.</p>

          <Link to="/shop" className="btn-primary">
            EXPLORE THE SHOP
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-header">
        <p className="section-label">THREADLINE</p>
        <h1>YOUR BAG.</h1>
        <p>You have {cart.length} product type(s) in your bag.</p>
      </div>

      <div className="cart-layout">
        <section className="cart-items">
          {cart.map((item) => (
            <article
              className="cart-item"
              key={`${item.id}-${item.size}`}
            >
              <img src={item.imageUrl} alt={item.name} />

              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>{item.category}</p>
                <p>Size: {item.size}</p>

                <div className="cart-quantity">
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.size,
                        item.quantity - 1
                      )
                    }
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.size,
                        item.quantity + 1
                      )
                    }
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="cart-item-right">
                <span>
                  R {(item.price * item.quantity).toFixed(2)}
                </span>

                <button
                  className="remove-item-btn"
                  onClick={() => removeFromCart(item.id, item.size)}
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </article>
          ))}
        </section>

        <aside className="cart-summary">
          <h2>ORDER SUMMARY</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>R {cartTotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Delivery</span>
            <span>R {deliveryFee.toFixed(2)}</span>
          </div>

          <div className="summary-row summary-total">
            <span>Total</span>
            <span>R {total.toFixed(2)}</span>
          </div>

          <button
            className="checkout-btn"
            onClick={() =>
              alert("Checkout functionality will be built next.")
            }
          >
            PROCEED TO CHECKOUT
          </button>

          <Link to="/shop" className="continue-shopping">
            CONTINUE SHOPPING
          </Link>
        </aside>
      </div>
    </main>
  );
}

export default Cart;