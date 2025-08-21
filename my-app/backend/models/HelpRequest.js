import mongoose from "mongoose";

const helpRequestSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  location: { type: String, required: true },
  requesterName: { type: String },
  contact: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("HelpRequest", helpRequestSchema);
