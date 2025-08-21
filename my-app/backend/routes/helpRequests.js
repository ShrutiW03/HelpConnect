import express from "express";
import HelpRequest from "../models/HelpRequest.js";

const router = express.Router();

// Input validation middleware
const validateHelpRequestInput = (req, res, next) => {
  if (!req.body.title || !req.body.location) {
    return res.status(400).json({
      message: "Title and location are required fields"
    });
  }
  next();
};

// Create help request
router.post("/", validateHelpRequestInput, async (req, res) => {
  try {
    const newHelpRequest = new HelpRequest({
      title: req.body.title,
      description: req.body.description,
      location: req.body.location,
      requesterName: req.body.requesterName,
      contact: req.body.contact
    });
    const savedHelpRequest = await newHelpRequest.save();
    res.status(201).json(savedHelpRequest);
  } catch (err) {
    res.status(500).json({
      message: "Failed to create help request",
      error: err.message
    });
  }
});

// Get all help requests with pagination and filtering
router.get("/", async (req, res) => {
  try {
    const { page = 1, limit = 10, title, location } = req.query;
    const query = {};

    if (title) query.title = new RegExp(title, 'i');
    if (location) query.location = new RegExp(location, 'i');

    const helpRequests = await HelpRequest.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await HelpRequest.countDocuments(query);

    res.status(200).json({
      helpRequests,
      totalPages: Math.ceil(count / limit),
      currentPage: page
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch help requests",
      error: err.message
    });
  }
});

// Get single help request
router.get("/:id", async (req, res) => {
  try {
    const helpRequest = await HelpRequest.findById(req.params.id);
    if (!helpRequest) {
      return res.status(404).json({ message: "Help request not found" });
    }
    res.status(200).json(helpRequest);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch help request",
      error: err.message
    });
  }
});

// Update entire help request
router.put("/:id", validateHelpRequestInput, async (req, res) => {
  try {
    const updatedHelpRequest = await HelpRequest.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        description: req.body.description,
        location: req.body.location,
        requesterName: req.body.requesterName,
        contact: req.body.contact
      },
      { new: true }
    );
    if (!updatedHelpRequest) {
      return res.status(404).json({ message: "Help request not found" });
    }
    res.status(200).json(updatedHelpRequest);
  } catch (err) {
    res.status(500).json({
      message: "Failed to update help request",
      error: err.message
    });
  }
});

// Partial update of help request
router.patch("/:id", async (req, res) => {
  try {
    const updatedHelpRequest = await HelpRequest.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    if (!updatedHelpRequest) {
      return res.status(404).json({ message: "Help request not found" });
    }
    res.status(200).json(updatedHelpRequest);
  } catch (err) {
    res.status(500).json({
      message: "Failed to update help request",
      error: err.message
    });
  }
});

// Delete help request
router.delete("/:id", async (req, res) => {
  try {
    const deletedHelpRequest = await HelpRequest.findByIdAndDelete(req.params.id);
    if (!deletedHelpRequest) {
      return res.status(404).json({ message: "Help request not found" });
    }
    res.status(200).json({ message: "Help request deleted successfully" });
  } catch (err) {
    res.status(500).json({
      message: "Failed to delete help request",
      error: err.message
    });
  }
});

export default router;
