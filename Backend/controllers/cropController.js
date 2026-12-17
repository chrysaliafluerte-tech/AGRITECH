import Crop from "../models/Crop.js";

export const getCrops = async (req, res) => {
  try {
    const filter = req.user.role === "admin" ? {} : { userId: req.user._id };
    const crops = await Crop.find(filter).sort({ createdAt: -1 });
    res.json(crops);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createCrop = async (req, res) => {
  try {
    const crop = await Crop.create({ ...req.body, userId: req.user._id });
    res.status(201).json(crop);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteCrop = async (req, res) => {
  try {
    await Crop.findByIdAndDelete(req.params.id);
    res.json({ message: "Crop deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
