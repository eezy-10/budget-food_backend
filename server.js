import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Food Budget API Running");
});

(async () => {
  try {
    // Wait for MongoDB connection
    await connectDB(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    // Start server only AFTER DB connects
    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });

  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1); // Exit app if DB fails
  }
})();


import foodRoutes from "./routes/foodRoutes.js";

app.use("/foods", foodRoutes);