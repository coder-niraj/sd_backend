"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _mongoose = _interopRequireDefault(require("mongoose"));
var Schema = _mongoose["default"].Schema;
var messageSchema = new Schema({
  to: {
    type: _mongoose["default"].Types.ObjectId,
    ref: "User"
  },
  from: {
    type: _mongoose["default"].Types.ObjectId,
    ref: "User"
  },
  message: {
    type: String
  },
  uniqueId: {
    type: String
  },
  identifier: {
    type: String
  },
  fromName: {
    type: String
  },
  msgType: {
    type: String
  },
  msgTime: {
    type: String
  },
  msgDate: {
    type: String
  },
  seen: {
    type: Boolean,
    "default": false
  },
  isGroup: {
    type: Boolean,
    "default": false
  },
  groupId: {
    type: String,
    ref: "Group"
  },
  avatar: {
    type: String
  }
}, {
  versionKey: false,
  timestamps: true
});
var _default = exports["default"] = _mongoose["default"].model("Message", messageSchema);