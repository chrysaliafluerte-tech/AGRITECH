import mongoose from "mongoose";

const farmSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    farmName: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    areaSize: { type: Number, required: true },
    primaryCropType: { type: String, default: "" },
    establishedDate: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model("Farm", farmSchema);
