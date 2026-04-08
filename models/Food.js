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
  category: {
    type: String
  },
  location: {
    lat: Number,
    lng: Number
  },
  image: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model("Food", foodSchema);