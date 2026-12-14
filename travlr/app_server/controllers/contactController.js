var fs = require("fs");
var contact = JSON.parse(fs.readFileSync("data/contact.json", "utf8"));

/*Get Contact View */
const getContactView = (req, res) => {
  res.render("contact", {
    title: "Contact",
    currentPage: "contact",
    contact,
    isContact: true,
  });
};

module.exports = { getContactView };
