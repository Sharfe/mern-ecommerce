import Order from "../models/Order.js";

// POST /api/orders  ->  place an order (this is our "payment" step).
// Protected: req.user is set by the `protect` middleware.
//
// In a real app you'd verify payment with a gateway (Razorpay/Stripe) before
// marking isPaid = true. Here we simulate a successful payment.
export const createOrder = async (req, res, next) => {
  try {
    const { orderItems, shippingAddress, paymentMethod } = req.body;

    if (!orderItems || orderItems.length === 0) {
      res.status(400);
      throw new Error("No order items");
    }

    // IMPORTANT: trust the server, not the client, for money.
    // We recompute the total from the items instead of believing the browser.
    const itemsPrice = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0);

    const order = await Order.create({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod: paymentMethod || "Mock",
      itemsPrice,
      totalPrice: itemsPrice, // (free shipping for now)
      isPaid: true,           // simulated successful payment
      paidAt: new Date(),
    });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/mine  ->  the logged-in user's order history
export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};
