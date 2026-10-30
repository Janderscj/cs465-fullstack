var express = require("express");
var router = express.Router();
const controller = require("../controllers/contact");

/* GET contact page. */
router.get("/", controller.getContact);

module.exports = router;
