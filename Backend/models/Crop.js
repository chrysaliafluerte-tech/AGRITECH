import mongoose from "mongoose";

const cropSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    farmId: { type: mongoose.Schema.Types.ObjectId, ref: "Farm" },
    cropName: { type: String, required: true, trim: true },
    variety: { type: String, default: "Standard" },
    quantity: { type: Number, required: true },
    plantedDate: { type: Date, required: true },
    estimatedHarvestDate: { type: Date },
    stage: { type: String, default: "Growing" },
    soilNotes: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Crop", cropSchema);
