import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true, default: 1 },
    totalAmount: { type: Number, required: true },
    bookingDate: { type: Date, default: Date.now },
    status: { type: String, default: "Confirmed" }
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
