const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  title: String,
  category: String,
  description: String,
  location: String,
  donorName: String,
  email: String,
  phone: String,
  imageUrl: String,
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  postedDate: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Donation", donationSchema);
