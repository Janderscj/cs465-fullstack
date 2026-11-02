const mongoose = require("mongoose");
const Trip = require("../models/travlr"); // Register model
const Model = mongoose.model("trips");

//Get: Retrieve all trips
// Regardless, response must include html status code
// and json msg to req client
const tripsList = async (req, res) => {
  const q = await Model.find({}) // No filter, get all trips
    .exec();
  console.log(q);

  if (!q) {
    // DB returned no results
    return res.status(404).json({ msg: "Trips not found" });
  } else {
    // Success, DB returned results
    return res.status(200).json(q);
  }
};

const getTripByCode = async (req, res) => {
  const q = await Model.findOne({ code: req.params.tripCode }).exec();
  console.log(q);

  if (!q) {
    return res.status(404).json({ msg: "Trip not found" });
  } else {
    return res.status(200).json(q);
  }
};

module.exports = {
  tripsList,
  getTripByCode,
};
