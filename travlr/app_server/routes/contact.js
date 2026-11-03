var express = require("express");
var router = express.Router();
var controller = require("../controllers/contact");

/* GET contact page. */
router.get("/", controller.getContact);

module.exports = router;
