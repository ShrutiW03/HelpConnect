const express = require("express");
const router = express.Router();
const {
  getDonations,
  addDonation,
  editDonation,
  deleteDonation,
} = require("../controllers/donationController");
const protect = require("../middleware/authMiddleware");

router.get("/", getDonations);
router.post("/", protect, addDonation);
router.put("/:id", protect, editDonation);
router.delete("/:id", protect, deleteDonation);

module.exports = router;
