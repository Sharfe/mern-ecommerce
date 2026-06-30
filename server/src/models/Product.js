import mongoose from "mongoose";

// A product in the store. "rating" represents quality (0–5 stars).
const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    brand: { type: String, default: "Generic" },
    category: { type: String, required: true, index: true },
    rating: { type: Number, default: 0, min: 0, max: 5 }, // quality
    numReviews: { type: Number, default: 0 },
    countInStock: { type: Number, default: 0 },
    image: { type: String, default: "https://via.placeholder.com/300x300?text=Product" },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
