var express = require("express");
var router = express.Router();
var controller = require("../controllers/meals");

/* GET rooms page */
router.get("/", controller.getMeals);

module.exports = router;
