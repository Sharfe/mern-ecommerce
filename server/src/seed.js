import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Product from "./models/Product.js";

// Run with:  npm run seed
// This wipes the products collection and inserts sample data so the store
// has something to show. Safe to run repeatedly.

const products = [
  { name: "Samsung Galaxy M14 5G", brand: "Samsung", category: "Mobiles", price: 13490, rating: 4.3, numReviews: 1820, countInStock: 25, description: "6000mAh battery, 50MP triple camera.", image: "https://picsum.photos/seed/galaxy/400" },
  { name: "Apple iPhone 15", brand: "Apple", category: "Mobiles", price: 71999, rating: 4.7, numReviews: 980, countInStock: 12, description: "A16 Bionic chip, 48MP main camera.", image: "https://picsum.photos/seed/iphone/400" },
  { name: "OnePlus Nord CE 3 Lite", brand: "OnePlus", category: "Mobiles", price: 17999, rating: 4.2, numReviews: 540, countInStock: 30, description: "108MP camera, 67W fast charging.", image: "https://picsum.photos/seed/oneplus/400" },
  { name: "Dell Inspiron 15 Laptop", brand: "Dell", category: "Laptops", price: 46990, rating: 4.1, numReviews: 320, countInStock: 8, description: "Intel i5, 16GB RAM, 512GB SSD.", image: "https://picsum.photos/seed/dell/400" },
  { name: "HP Pavilion 14", brand: "HP", category: "Laptops", price: 58990, rating: 4.4, numReviews: 210, countInStock: 6, description: "Ryzen 7, 16GB RAM, backlit keyboard.", image: "https://picsum.photos/seed/hp/400" },
  { name: "Apple MacBook Air M2", brand: "Apple", category: "Laptops", price: 99900, rating: 4.8, numReviews: 760, countInStock: 5, description: "M2 chip, 13.6-inch Liquid Retina.", image: "https://picsum.photos/seed/macbook/400" },
  { name: "Sony WH-1000XM4 Headphones", brand: "Sony", category: "Audio", price: 19990, rating: 4.6, numReviews: 1340, countInStock: 18, description: "Industry-leading noise cancellation.", image: "https://picsum.photos/seed/sony/400" },
  { name: "boAt Airdopes 141", brand: "boAt", category: "Audio", price: 1299, rating: 4.0, numReviews: 5400, countInStock: 100, description: "42H playback, low latency gaming mode.", image: "https://picsum.photos/seed/boat/400" },
  { name: "Noise ColorFit Pro 4 Watch", brand: "Noise", category: "Wearables", price: 1799, rating: 3.9, numReviews: 2100, countInStock: 60, description: "1.72-inch display, SpO2, 100 sports modes.", image: "https://picsum.photos/seed/noise/400" },
  { name: "Apple Watch SE", brand: "Apple", category: "Wearables", price: 29900, rating: 4.5, numReviews: 430, countInStock: 14, description: "Crash detection, fitness tracking.", image: "https://picsum.photos/seed/applewatch/400" },
  { name: "Levi's Men's Slim Jeans", brand: "Levi's", category: "Fashion", price: 1499, rating: 4.2, numReviews: 880, countInStock: 50, description: "511 slim fit, stretch denim.", image: "https://picsum.photos/seed/jeans/400" },
  { name: "Nike Revolution 6 Shoes", brand: "Nike", category: "Fashion", price: 2795, rating: 4.4, numReviews: 1260, countInStock: 40, description: "Lightweight running shoes.", image: "https://picsum.photos/seed/nike/400" },
];

const run = async () => {
  await connectDB();
  await Product.deleteMany({});           // clear old data
  await Product.insertMany(products);     // insert fresh
  console.log(`🌱 Seeded ${products.length} products`);
  await mongoose.connection.close();
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
