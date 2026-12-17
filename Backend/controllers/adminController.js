import User from "../models/User.js";
import Farm from "../models/Farm.js";
import Product from "../models/Product.js";

export const getAdminStats = async (req, res) => {
  try {
    const [totalUsers, totalFarms, totalProducts, recentUsers, recentProducts] =
      await Promise.all([
        User.countDocuments(),
        Farm.countDocuments(),
        Product.countDocuments(),
        User.find().select("-password").sort({ createdAt: -1 }).limit(5),
        Product.find().sort({ createdAt: -1 }).limit(5)
      ]);
    res.json({ totalUsers, totalFarms, totalProducts, recentUsers, recentProducts });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
