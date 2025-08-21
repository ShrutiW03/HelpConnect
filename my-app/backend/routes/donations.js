import express from "express";
import Donation from "../models/Donation.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const newDonation = new Donation(req.body);
    const saved = await newDonation.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const donations = await Donation.find();
    res.status(200).json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;

router.delete("/:id", async (req, res) => {
  try {
    await Donation.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Donation deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
