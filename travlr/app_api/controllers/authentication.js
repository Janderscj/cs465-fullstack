const mongoose = require("mongoose");
const User = require("../models/user");
const passport = require("passport");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  // validate request body
  if (!req.body.email || !req.body.password || !req.body.name) {
    return res
      .status(400)
      .json({ message: "Email, password, and name are required." });
  }

  const user = new User({
    name: req.body.name, // Set user name
    email: req.body.email, // Set user email
    password: "", // Set user password
  });
  user.setPassword(req.body.password); // Hash and set user password
  const savedUser = await user.save(); // Save user to database

  if (!savedUser) {
    return res.status(400).json({ message: "Failed to register user." });
  } else {
    const token = user.generateJWT(); // Generate authentication token
    return res
      .status(201)
      .json({ message: "User registered successfully.", token });
  }
};

const login = (req, res) => {
  // Validate message to ensure that email and password are present.
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: "All fields required" });
  }

  // Delegate authentication  to passport module
  passport.authenticate("local", (err, user, info) => {
    if (err) {
      // Error in Authentication Process
      return res.status(404).json(err);
    }

    if (user) {
      // Auth succeeded - generate JWT and return to caller
      const token = user.generateJWT();
      res.status(200).json({ token });
    } else {
      // Auth failed return error
      res.status(401).json(info);
    }
  })(req, res);
};

module.exports = {
  register,
  login,
};
