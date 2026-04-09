import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  restaurant: {
    type: String,
    required: true
  },
  category: { type: String },
  location: {
    lat: Number,
    lng: Number
  },
  image: String
}, { timestamps: true });

export default mongoose.model("Food", foodSchema);