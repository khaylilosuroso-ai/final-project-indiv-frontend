import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    userId: {
      type: String, // sementara dummy (nanti bisa JWT)
    },
    items: [
      {
        productId: String,
        name: String,
        price: Number,
        image: String,
        qty: { type: Number, default: 1 },
      },
    ],
    total: Number,
    status: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.models.Order ||
  mongoose.model("Order", OrderSchema);