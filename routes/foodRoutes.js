import express from "express";
import { getFoodsByBudget } from "../controllers/foodController.js";

const router = express.Router();

// GET /foods?budget=300
router.get("/", getFoodsByBudget);

export default router;