import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, updateQty, removeFromCart, totalPrice } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="page">
        <h2>Your cart is empty</h2>
        <Link to="/products" className="link-btn">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-items">
        <h2>My Cart ({items.length})</h2>
        {items.map((item) => (
          <div key={item._id} className="cart-row">
            <img src={item.image} alt={item.name} />
            <div className="cart-info">
              <div className="cart-name">{item.name}</div>
              <div className="cart-price">₹{item.price.toLocaleString("en-IN")}</div>
            </div>
            <div className="cart-actions">
              <div className="qty">
                <button onClick={() => updateQty(item._id, item.qty - 1)}>−</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item._id, item.qty + 1)}>+</button>
              </div>
              <button className="remove" onClick={() => removeFromCart(item._id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      {/* ---- Price summary panel (Flipkart-style) ---- */}
      <aside className="cart-summary">
        <h3>Price Details</h3>
        <div className="summary-row">
          <span>Items total</span>
          <span>₹{totalPrice.toLocaleString("en-IN")}</span>
        </div>
        <div className="summary-row">
          <span>Delivery</span>
          <span className="free">FREE</span>
        </div>
        <div className="summary-row total">
          <span>Total Amount</span>
          <span>₹{totalPrice.toLocaleString("en-IN")}</span>
        </div>
        <button className="checkout-btn" onClick={() => navigate("/checkout")}>
          Place Order
        </button>
      </aside>
    </div>
  );
}
