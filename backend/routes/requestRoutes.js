const express = require("express");
const {
  getRequests,
  addRequest,
  updateRequest,
  deleteRequest,
} = require("../controllers/requestController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getRequests);
router.post("/", protect, addRequest);
router.put("/:id", protect, updateRequest);
router.delete("/:id", protect, deleteRequest);

module.exports = router;
