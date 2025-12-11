import mongoose from "mongoose";

const salesSchema = new mongoose.Schema({
    // Reference to shop
shopName: { type: String, required: true },
phoneNumber: String,
  items: [
    {
      productId: String,
      productName: String,
      quantity: Number,
      price: Number,
      subtotal: Number
    }
  ],

  totalAmount: Number,
  paymentMode: String, // cash, upi, card
  date: { type: Date, default: Date.now }
});

export const Sales = mongoose.model("Sales", salesSchema);
