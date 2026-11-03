var express = require("express");
var router = express.Router();
var controller = require("../controllers/news");

/* GET news page */
router.get("/", controller.getNews);

module.exports = router;
