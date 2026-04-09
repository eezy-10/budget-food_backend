import mongoose from "mongoose";
import dotenv from "dotenv";
import Food from "./models/Food.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

const foods = [
  { name: "Chicken Biryani", price: 250, restaurant: "Karachi Foods", category: "Desi" },
  { name: "Zinger Burger", price: 300, restaurant: "Burger Lab", category: "Fast Food" },
  { name: "Daal Chawal", price: 150, restaurant: "Local Dhaba", category: "Desi" },
  { name: "Chicken Shawarma", price: 180, restaurant: "Arabian Bites", category: "Fast Food" }
];

const seedData = async () => {
  await Food.insertMany(foods);
  console.log("Data Inserted");
  process.exit();
};

seedData();