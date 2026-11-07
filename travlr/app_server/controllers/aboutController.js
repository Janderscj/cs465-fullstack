var fs = require("fs");
var aboutCtr = JSON.parse(fs.readFileSync("data/about.json", "utf8"));

/*Get About View */
const getAboutView = (req, res) => {
  res.render("about", {
    title: "About",
    currentPage: "about",
    aboutCtr,
    isAbout: true,
  });
};

module.exports = { getAboutView };
