"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _mongoose = _interopRequireDefault(require("mongoose"));
var Schema = _mongoose["default"].Schema;
var groupSchema = new Schema({
  name: {
    type: String
  },
  admin: {
    type: _mongoose["default"].Types.ObjectId,
    ref: "User"
  },
  users: {
    type: Array
  },
  groupId: {
    type: String
  },
  avatar: {
    type: String
  },
  createAt: {
    type: String
  }
}, {
  versionKey: false,
  timestamps: true
});
var _default = exports["default"] = _mongoose["default"].model("Group", groupSchema);