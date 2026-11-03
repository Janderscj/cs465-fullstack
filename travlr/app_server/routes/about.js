var express = require("express");
var router = express.Router();
var controller = require("../controllers/aboutCtr");

/* GET about page. */
router.get("/", controller.getAboutCtr);

module.exports = router;
