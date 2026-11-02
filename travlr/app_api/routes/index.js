const express = require("express");
const router = express.Router();

const tripsController = require("../controllers/trips");

// Get all trips
router.get("/trips", tripsController.tripsList);

// Get a trip by code
router.get("/trips/:tripCode", tripsController.getTripByCode);

module.exports = router;
