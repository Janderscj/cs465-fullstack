var express = require("express");
var router = express.Router();
var controller = require("../controllers/aboutController");

/* GET about view. */
router.get("/", controller.getAboutView);

module.exports = router;
