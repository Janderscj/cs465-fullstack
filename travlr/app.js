var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

var indexRouter = require("./app_server/routes/indexRoute");
var usersRouter = require("./app_server/routes/usersRoute");
var roomsRouter = require("./app_server/routes/roomsRoute");
var travelRouter = require("./app_server/routes/travelRoute");
var contactRouter = require("./app_server/routes/contactRoute");
var mealsRouter = require("./app_server/routes/mealsRoute");
var aboutRouter = require("./app_server/routes/aboutRoute");
var newsRouter = require("./app_server/routes/newsRoute");
var apiRouter = require("./app_api/routes/index");

var handlebars = require("hbs");

var app = express();

// view engine setup
app.set("views", path.join(__dirname, "app_server", "views"));
app.set("view engine", "hbs");

// register partials for handlebars (https://www.npmjs.com/package/hbs)
handlebars.registerPartials(__dirname + "/app_server/views/partials");

// Bring in database
require("./app_api/models/db");

app.use(logger("dev"));

// Enable CORS before API routes and body parsing.
app.use("/api", (req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:4200");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Mount routers
app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/travel", travelRouter);
app.use("/rooms", roomsRouter);
app.use("/meals", mealsRouter);
app.use("/meals", mealsRouter);
app.use("/contact", contactRouter);
app.use("/about", aboutRouter);
app.use("/news", newsRouter);
app.use("/api", apiRouter);
app.use(express.static(path.join(__dirname, "public")));

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
