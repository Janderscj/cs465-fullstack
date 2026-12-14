const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

const tripsController = require("../controllers/trips");
const authController = require("../controllers/authentication");

// Method to authenticate our JWT
function authenticateJWT(req, res, next) {
  const authHeader = req.headers["authorization"];
  console.log("Auth Header: " + authHeader);

  if (authHeader == null) {
    console.log("Auth Header Required but NOT PRESENT!");
    return res.sendStatus(401);
  }

  let headers = authHeader.split(" ");
  if (headers.length < 1) {
    console.log("Not enough tokens in Auth Header: " + headers.length);
    return res.sendStatus(501);
  }
  const token = authHeader.split(" ")[1];
  // console.log('Token: ' + token);

  if (token == null) {
    console.log("Null Bearer Token");
    return res.sendStatus(401);
  }

  // console.log(process.env.JWT_SECRET);
  // console.log(jwt.decode(token));
  const verified = jwt.verify(
    token,
    process.env.JWT_SECRET,
    (err, verified) => {
      if (err) {
        return res.sendStatus(401).json("Token Validation Error!");
      }
      req.auth = verified; // Set the auth paramto the decoded object
      next(); // We need to continue or this will hang forever
    },
  );
}

// Get all trips
router
  .route("/trips")
  .get(tripsController.tripsList) // Get Method for retrieving all trips
  .post(authenticateJWT, tripsController.tripsAddTrip); // Post Method for adding a trip

// Register a new user
router.route("/register").post(authController.register);

// Login a user
router.route("/login").post(authController.login);

// Get a trip by code
router
  .route("/trips/:tripCode")
  .get(tripsController.getTripByCode)
  // Update a trip by code (requires authentication)
  .put(authenticateJWT, tripsController.tripsUpdateTrip);

module.exports = router;
