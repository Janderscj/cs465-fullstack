var express = require("express");
var router = express.Router();
var controller = require("../controllers/rooms");

/* GET rooms page */
router.get("/", controller.Rooms);

module.exports = router;
