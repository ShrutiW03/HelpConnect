import mongoose from "mongoose";

const donationSchema = new mongoose.Schema({
  type: { type: String, required: true },
  description: { type: String },
  location: { type: String, required: true },
  donorName: { type: String },
  contact: { type: String },
  createdAt: { type: Date, default: Date.now },
  email: {type: String},
  phone: {type: String}
});

export default mongoose.model("Donation", donationSchema);