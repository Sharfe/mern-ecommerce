import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

// Top navigation bar shown on every logged-in page.
export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">🛒 MyShop</Link>

      <div className="nav-links">
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/cart" className="nav-cart">
          Cart
          {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
        </NavLink>
      </div>

      <div className="nav-right">
        <span className="nav-user">Hi, {user?.name?.split(" ")[0]}</span>
        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}
