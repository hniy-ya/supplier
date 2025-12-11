import mongoose from "mongoose";

const shopSchema = new mongoose.Schema({
  
  shopName: { type: String, required: true },
  ownerName: String,
  phone: String,
  address: String,

  // Barcode generated only using shopId
  barcode: String,

  createdAt: { type: Date, default: Date.now }
});

export const Shop = mongoose.model("Shop", shopSchema);


