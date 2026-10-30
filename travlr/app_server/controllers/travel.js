var fs = require("fs");
var trips = JSON.parse(fs.readFileSync("data/trips.json", "utf8"));

/*Get Travel View */
const getTravel = (req, res) => {
  res.render("travel", {
    title: "Travlr Getaways",
    trips,
    isTrips: true,
  });
};

module.exports = { getTravel };
