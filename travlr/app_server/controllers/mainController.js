var fs = require("fs");
var path = require("path");
var indexPage = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../../data/index.json"), "utf8"),
);
/*GET Homepage */
const index = (req, res) => {
  res.render("indexPage", {
    title: "Travlr Getaway",
    page: indexPage[0],
    isHome: true,
  });
};

module.exports = { index };
