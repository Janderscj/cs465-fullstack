const express = require("express");
const router = express.Router();

const tripsController = require("../controllers/trips");

// Get all trips
router
  .route("/trips")
  .get(tripsController.tripsList) // Get Method for retrieving all trips
  .post(tripsController.tripsAddTrip); // Post Method for adding a trip

// Get a trip by code
router
  .route("/trips/:tripCode")
  .get(tripsController.getTripByCode)
  .put(tripsController.tripsUpdateTrip);

module.exports = router;
