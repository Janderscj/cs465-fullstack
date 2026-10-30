var fs = require("fs");
var path = require("path");
var rooms = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../../data/rooms.json"), "utf8"),
);

/*Get Rooms View */
const Rooms = (req, res) => {
  res.render("rooms", {
    title: "Rooms - Travlr Getaways Website Template",
    currentPage: "rooms",
    rooms,
    isRooms: true,
  });
};

module.exports = { Rooms };
