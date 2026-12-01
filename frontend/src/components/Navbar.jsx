import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        THREADLINE<span>.</span>
      </Link>

      <div className="navbar-links">
        <Link to="/">HOME</Link>
        <Link to="/shop">SHOP</Link>
        <Link to="/about">ABOUT</Link>
        <Link to="/contact">CONTACT</Link>
      </div>

      <Link to="/cart" className="navbar-cart">
        <ShoppingBag size={19} />
        <span>BAG ({cartCount})</span>
      </Link>
    </nav>
  );
}

export default Navbar;