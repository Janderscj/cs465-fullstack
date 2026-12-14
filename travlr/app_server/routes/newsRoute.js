var express = require("express");
var router = express.Router();
var controller = require("../controllers/newsController");

/* GET news view */
router.get("/", controller.getNewsView);

module.exports = router;
