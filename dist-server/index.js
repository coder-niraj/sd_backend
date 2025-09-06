"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
var _express = _interopRequireDefault(require("express"));
var _http = _interopRequireDefault(require("http"));
var _morgan = _interopRequireDefault(require("morgan"));
var _socket = _interopRequireDefault(require("./controllers/socket"));
var _cors = _interopRequireDefault(require("cors"));
var _dotenv = _interopRequireDefault(require("dotenv"));
var _auth = _interopRequireDefault(require("./controllers/auth"));
var _Connect = _interopRequireDefault(require("./helper/Connect"));
//inbuilt modules

//custom modules

//variables
var app = _socket["default"].app;
_dotenv["default"].config();

//logger 
app.use((0, _morgan["default"])('dev'));
app.use((0, _cors["default"])({
  origin: "*"
}));

//body json
app.use(_express["default"].json());

//connect mongodb
_Connect["default"].DBConnect().then(function () {
  console.log("----------mongoDB is connected----------");
})["catch"](function (err) {
  console.log("err occurred : ", err);
});

//test call
app.use("/server", function (req, res) {
  res.send("server is running ... :)");
});

//controller
app.use("/user", _auth["default"]);
var port = process.env.port || 3000;
//start server on port
_socket["default"].server.listen(port, function () {
  console.log("----------server is on port ".concat(port, "---------"));
});