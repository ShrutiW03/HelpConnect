const Donation = require("../models/Donation");

exports.getDonations = async (req, res) => {
  const donations = await Donation.find();
  res.json(donations);
};

exports.addDonation = async (req, res) => {
  try {
    const { id } = req.user;
    console.log(id);
    const donation = await Donation.create({ user_id: id, ...req.body });
    res.status(201).json(donation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.editDonation = async (req, res) => {
  const { id } = req.params;
  try {
    const donation = await Donation.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.json(donation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteDonation = async (req, res) => {
  const { id } = req.params;
  await Donation.findByIdAndDelete(id);
  res.status(204).send();
};
