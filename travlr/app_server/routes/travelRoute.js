var express = require("express");
var router = express.Router();
var controller = require("../controllers/travelController");

/* GET travel view */
router.get("/", controller.getTravelView);

module.exports = router;
