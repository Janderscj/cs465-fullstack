const mongoose = require("mongoose");
const Trip = require("../models/travlr"); // Register model
const Model = mongoose.model("trips");

// Get: Retrieve all trips
// Regardless, response must include html status code
// and json msg to req client
const tripsList = async (req, res) => {
  const trips = await Model.find({}) // No filter, get all trips
    .exec();
  console.log(trips);

  if (!trips) {
    // DB returned no results
    return res.status(404).json({ msg: "Trips not found" });
  } else {
    // Success, DB returned results
    return res.status(200).json(trips);
  }
};

const getTripByCode = async (req, res) => {
  const trip = await Trip.findOne({ code: req.params.tripCode }).exec();
  console.log(trip);

  if (!trip) {
    return res.status(404).json({ msg: "Trip not found" });
  } else {
    return res.status(200).json(trip);
  }
};

module.exports = {
  tripsList,
  getTripByCode,
};
