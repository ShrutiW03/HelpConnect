const Request = require("../models/requestModel");

const getRequests = async (req, res) => {
  const requests = await Request.find().sort({ postedDate: -1 });
  res.json(requests);
};

const addRequest = async (req, res) => {
  console.log("first");
  const { title, category, description, location, requesterName, urgency } =
    req.body;

  const newRequest = new Request({
    title,
    category,
    description,
    location,
    requesterName,
    urgency,
    user: req.user._id,
  });

  const saved = await newRequest.save();
  res.status(201).json(saved);
};

const updateRequest = async (req, res) => {
  const request = await Request.findById(req.params.id);

  if (!request) return res.status(404).json({ message: "Request not found" });
  if (request.user.toString() !== req.user._id.toString())
    return res.status(401).json({ message: "Not authorized" });

  Object.assign(request, req.body);
  const updated = await request.save();
  res.json(updated);
};

const deleteRequest = async (req, res) => {
  const request = await Request.findById(req.params.id);

  if (!request) return res.status(404).json({ message: "Request not found" });
  if (request.user.toString() !== req.user._id.toString())
    return res.status(401).json({ message: "Not authorized" });

  await request.deleteOne();
  res.json({ message: "Request deleted" });
};

module.exports = {
  getRequests,
  addRequest,
  updateRequest,
  deleteRequest,
};
