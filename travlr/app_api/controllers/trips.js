const mongoose = require("mongoose");
const Trip = require("../models/travlr"); // Register model
const Model = mongoose.model("trips");

// Get all trips
// GET: /trips - Get all trips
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

// GET: /trips/:tripCode - Get a trip by code
// Regardless, response must include html status code
// and json msg to req client
const getTripByCode = async (req, res) => {
  const trip = await Trip.findOne({ code: req.params.tripCode }).exec();
  console.log(trip);

  if (!trip) {
    return res.status(404).json({ msg: "Trip not found" });
  } else {
    return res.status(200).json(trip);
  }
};

// POST: /trips - Adds a new trip
// Regardless, response must include html status code
// and json msg to req client
const tripsAddTrip = async (req, res) => {
  const newTrip = new Trip({
    code: req.body.code,
    name: req.body.name,
    length: req.body.length,
    start: req.body.start,
    resort: req.body.resort,
    perPerson: req.body.perPerson,
    image: req.body.image,
    description: req.body.description,
  });

  const savedTrip = await newTrip.save();
  if (!savedTrip) {
    return res.status(400).json({ err });
  } else {
    return res.status(201).json(savedTrip);
  }
};

// PUT: /trips/:tripCode - Update a trip by code
// Regardless, response must include html status code
// and json msg to req client
const tripsUpdateTrip = async (req, res) => {
  try {
    const updatedTrip = await Model.findOneAndUpdate(
      { code: req.params.tripCode },
      {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description,
      },
    ).exec();

    if (!updatedTrip) {
      return res.status(404).json({ err: "Trip not found" });
    } else {
      return res.status(201).json(updatedTrip);
    }
  } catch (err) {
    return res.status(400).json({ err });
  }
};

module.exports = {
  tripsList,
  getTripByCode,
  tripsAddTrip,
  tripsUpdateTrip,
};
