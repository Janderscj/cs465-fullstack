var fs = require("fs");
var path = require("path");
var rooms = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../../data/rooms.json"), "utf8"),
);

/*Get Rooms View */
const getRoomsView = (req, res) => {
  res.render("rooms", {
    title: "Rooms",
    currentPage: "rooms",
    rooms,
    isRooms: true,
  });
};

module.exports = { getRoomsView };
