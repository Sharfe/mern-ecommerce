import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import api from "../api/axios";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();

  const [address, setAddress] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "India",
  });
  const [placing, setPlacing] = useState(false);
  const [order, setOrder] = useState(null); // set after success
  const [error, setError] = useState("");

  const onChange = (e) =>
    setAddress({ ...address, [e.target.name]: e.target.value });

  const placeOrder = async (e) => {
    e.preventDefault();
    setPlacing(true);
    setError("");
    try {
      // Send the cart to the backend. The server recomputes the price and
      // saves the order (our simulated "payment").
      const { data } = await api.post("/orders", {
        // Map cart items to the order shape the backend expects.
        // The cart's `_id` IS the product's id, so it goes into `product`.
        orderItems: items.map((i) => ({
          product: i._id,
          name: i.name,
          price: i.price,
          qty: i.qty,
          image: i.image,
        })),
        shippingAddress: address,
        paymentMethod: "Mock",
      });
      setOrder(data);
      clearCart();
    } catch (err) {
      setError(err.response?.data?.message || "Could not place order");
    } finally {
      setPlacing(false);
    }
  };

  // ---- Success screen ----
  if (order) {
    return (
      <div className="page success">
        <div className="success-icon">✅</div>
        <h2>Order placed successfully!</h2>
        <p>Order ID: <strong>{order._id}</strong></p>
        <p>Amount paid: <strong>₹{order.totalPrice.toLocaleString("en-IN")}</strong></p>
        <Link to="/products" className="link-btn">Continue Shopping</Link>
      </div>
    );
  }

  // Guard: nothing to check out.
  if (items.length === 0) {
    return (
      <div className="page">
        <h2>Nothing to check out</h2>
        <Link to="/products" className="link-btn">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <form className="address-form" onSubmit={placeOrder}>
        <h2>Delivery Address</h2>
        {error && <div className="auth-error">{error}</div>}

        <input name="fullName" placeholder="Full name" value={address.fullName} onChange={onChange} required />
        <input name="address" placeholder="Address" value={address.address} onChange={onChange} required />
        <input name="city" placeholder="City" value={address.city} onChange={onChange} required />
        <input name="postalCode" placeholder="PIN code" value={address.postalCode} onChange={onChange} required />
        <input name="country" placeholder="Country" value={address.country} onChange={onChange} required />

        <h3>Payment Method</h3>
        <label className="pay-option">
          <input type="radio" checked readOnly /> Mock Payment (demo)
        </label>

        <button type="submit" disabled={placing}>
          {placing ? "Processing payment..." : `Pay ₹${totalPrice.toLocaleString("en-IN")}`}
        </button>
      </form>

      <aside className="cart-summary">
        <h3>Order Summary</h3>
        {items.map((i) => (
          <div className="summary-row" key={i._id}>
            <span>{i.name} × {i.qty}</span>
            <span>₹{(i.price * i.qty).toLocaleString("en-IN")}</span>
          </div>
        ))}
        <div className="summary-row total">
          <span>Total</span>
          <span>₹{totalPrice.toLocaleString("en-IN")}</span>
        </div>
      </aside>
    </div>
  );
}
