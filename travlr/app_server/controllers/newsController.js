var fs = require("fs");
var path = require("path");
var news = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../../data/news.json"), "utf8"),
);

/*Get News View */
const getNewsView = (req, res) => {
  res.render("news", {
    title: "News",
    currentPage: "news",
    categories: news.categories,
    article: news.article,
    isNews: true,
  });
};

module.exports = { getNewsView };
