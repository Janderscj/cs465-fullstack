var express = require("express");
var router = express.Router();
var controller = require("../controllers/roomsController");

/* GET rooms view */
router.get("/", controller.getRoomsView);

module.exports = router;
