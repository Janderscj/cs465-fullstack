var express = require("express");
var router = express.Router();
var controller = require("../controllers/contactController");

/* GET contact view. */
router.get("/", controller.getContactView);

module.exports = router;
