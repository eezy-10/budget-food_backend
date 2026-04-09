import Food from "../models/Food.js";

export const getFoodsByBudget = async (req, res) => {
  try {
    const { budget, category } = req.query;

    let query = {
      price: { $lte: Number(budget) }
    };

    if (category) {
      query.category = { $regex: `^${category}$`, $options: "i" };
    }

    const foods = await Food.find(query).sort({ price: 1 });

    res.status(200).json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}