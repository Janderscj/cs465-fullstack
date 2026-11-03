var fs = require("fs");
var meals = JSON.parse(fs.readFileSync("data/meals.json", "utf8"));

/*Get Travel View */
const getMeals = (req, res) => {
  res.render("meals", {
    title: "Travlr Getaways",
    meals,
    isMeals: true,
  });
};

module.exports = { getMeals };
