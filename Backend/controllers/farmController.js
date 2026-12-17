import Farm from "../models/Farm.js";

export const getFarms = async (req, res) => {
  try {
    const filter = req.user.role === "admin" ? {} : { userId: req.user._id };
    const farms = await Farm.find(filter).sort({ createdAt: -1 });
    res.json(farms);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createFarm = async (req, res) => {
  try {
    const farm = await Farm.create({ ...req.body, userId: req.user._id });
    res.status(201).json(farm);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteFarm = async (req, res) => {
  try {
    await Farm.findByIdAndDelete(req.params.id);
    res.json({ message: "Farm deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
