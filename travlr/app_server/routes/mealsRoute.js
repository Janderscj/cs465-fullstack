var express = require("express");
var router = express.Router();
var controller = require("../controllers/mealsController");

/* GET meals view */
router.get("/", controller.getMealsView);

module.exports = router;
