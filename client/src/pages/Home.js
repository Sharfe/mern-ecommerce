import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// A simple dashboard shown right after login, linking into the app.
export default function Home() {
  const { user } = useAuth();

  return (
    <div className="page">
      <h2>Welcome back, {user?.name} 👋</h2>
      <p>What would you like to do today?</p>

      <div className="dash-grid">
        <Link to="/products" className="dash-card">
          <span className="dash-emoji">🛍️</span>
          <strong>Shop Products</strong>
          <small>Search, filter & add to cart</small>
        </Link>
        <Link to="/cart" className="dash-card">
          <span className="dash-emoji">🛒</span>
          <strong>My Cart</strong>
          <small>Review items & checkout</small>
        </Link>
        <Link to="/users" className="dash-card">
          <span className="dash-emoji">👥</span>
          <strong>Users</strong>
          <small>Browse, filter & export</small>
        </Link>
      </div>
    </div>
  );
}
