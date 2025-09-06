"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _mongoose = _interopRequireDefault(require("mongoose"));
var Schema = _mongoose["default"].Schema;
var SocketSchema = new Schema({
  socketId: {
    type: String,
    "default": false
  },
  userId: {
    type: _mongoose["default"].Types.ObjectId,
    ref: "User"
  }
}, {
  timestamps: true
});
var _default = exports["default"] = _mongoose["default"].model("Sockets", SocketSchema);