"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
var _typeof = require("@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _toConsumableArray2 = _interopRequireDefault(require("@babel/runtime/helpers/toConsumableArray"));
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime/helpers/createClass"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _http = _interopRequireDefault(require("http"));
var _express = _interopRequireWildcard(require("express"));
var _User = _interopRequireDefault(require("../models/User"));
var _events = _interopRequireDefault(require("events"));
var _socket = require("socket.io");
var _cors = _interopRequireDefault(require("cors"));
var _Sockets = _interopRequireDefault(require("../models/Sockets"));
var _validator = _interopRequireDefault(require("../middlewares/validator"));
var _mongoose = _interopRequireDefault(require("mongoose"));
var _morgan = _interopRequireDefault(require("morgan"));
var _Message = _interopRequireDefault(require("../models/Message"));
var _Group = _interopRequireDefault(require("../models/Group"));
var _moment = _interopRequireDefault(require("moment"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != _typeof(e) && "function" != typeof e) return { "default": e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n["default"] = e, t && t.set(e, n), n; }
//user defined module

var _require = require('uuid'),
  uuidv4 = _require.v4;
//variables
var app = (0, _express["default"])();
var server = _http["default"].createServer(app);
var middleware = new _validator["default"].userAuthValidator();
var io = new _socket.Server(server, {
  cors: {
    origin: "*"
  }
});
io.on("connection", function (socket) {
  //personal messages

  socket.on("user_connected", /*#__PURE__*/function () {
    var _ref = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee(user) {
      var userObj, foundUser;
      return _regenerator["default"].wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            _context.next = 2;
            return JSON.parse(user);
          case 2:
            userObj = _context.sent;
            _context.next = 5;
            return _Sockets["default"].findOne({
              userId: userObj._id
            });
          case 5:
            foundUser = _context.sent;
            if (!foundUser) {
              _context.next = 11;
              break;
            }
            _context.next = 9;
            return _Sockets["default"].findByIdAndUpdate(foundUser._id, {
              socketId: socket.id
            });
          case 9:
            _context.next = 13;
            break;
          case 11:
            _context.next = 13;
            return new _Sockets["default"]({
              socketId: socket.id,
              userId: userObj._id
            }).save();
          case 13:
          case "end":
            return _context.stop();
        }
      }, _callee);
    }));
    return function (_x) {
      return _ref.apply(this, arguments);
    };
  }());
  socket.on("message", /*#__PURE__*/function () {
    var _ref2 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee2(msg) {
      var msgObj, foundUser, foundUser2;
      return _regenerator["default"].wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            console.log("web....................");
            _context2.next = 3;
            return JSON.parse(msg);
          case 3:
            msgObj = _context2.sent;
            _context2.next = 6;
            return _Sockets["default"].findOne({
              userId: msgObj.to
            }).populate("userId");
          case 6:
            foundUser = _context2.sent;
            _context2.next = 9;
            return _Sockets["default"].findOne({
              userId: msgObj.from
            }).populate("userId");
          case 9:
            foundUser2 = _context2.sent;
            // socket.to(foundUser.socketId).emit("res-message", {
            //     message: true
            // });
            msgObj["identifier"] = "".concat(msgObj.to, "-").concat(msgObj.from);
            console.log(msgObj);
            msgObj["fromName"] = foundUser2.userId.name;
            _Message["default"].create(msgObj).then(function (obj) {
              socket.to(foundUser.socketId).emit("res-message", obj);
            })["catch"](function (err) {
              console.log("here err : ", err);
            });
          case 14:
          case "end":
            return _context2.stop();
        }
      }, _callee2);
    }));
    return function (_x2) {
      return _ref2.apply(this, arguments);
    };
  }());

  //group joining

  socket.on("joinGroup", /*#__PURE__*/function () {
    var _ref3 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee3(groupData) {
      var groupObj, id;
      return _regenerator["default"].wrap(function _callee3$(_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            _context3.next = 2;
            return JSON.parse(groupData);
          case 2:
            groupObj = _context3.sent;
            id = groupObj === null || groupObj === void 0 ? void 0 : groupObj.groupId;
            socket.join(id);
            io.to(id).emit('group-res-message');
          case 6:
          case "end":
            return _context3.stop();
        }
      }, _callee3);
    }));
    return function (_x3) {
      return _ref3.apply(this, arguments);
    };
  }());

  //send group chat message to group

  socket.on("group-get-message", /*#__PURE__*/function () {
    var _ref4 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee4(msg) {
      var msgObj;
      return _regenerator["default"].wrap(function _callee4$(_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            _context4.next = 2;
            return JSON.parse(msg);
          case 2:
            msgObj = _context4.sent;
            _context4.next = 5;
            return _Message["default"].create(msgObj);
          case 5:
            io.to(msgObj === null || msgObj === void 0 ? void 0 : msgObj.groupId).emit("group-send-message", msgObj);
          case 6:
          case "end":
            return _context4.stop();
        }
      }, _callee4);
    }));
    return function (_x4) {
      return _ref4.apply(this, arguments);
    };
  }());

  // for both

  socket.on("seen-message", /*#__PURE__*/function () {
    var _ref5 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee5(message) {
      var data;
      return _regenerator["default"].wrap(function _callee5$(_context5) {
        while (1) switch (_context5.prev = _context5.next) {
          case 0:
            _context5.next = 2;
            return JSON.parse(message);
          case 2:
            data = _context5.sent;
            _context5.next = 5;
            return _Message["default"].findByIdAndUpdate(data._id, {
              seen: true
            }, {
              "new": true
            });
          case 5:
          case "end":
            return _context5.stop();
        }
      }, _callee5);
    }));
    return function (_x5) {
      return _ref5.apply(this, arguments);
    };
  }());
});
var handleMessage = /*#__PURE__*/function () {
  function handleMessage() {
    (0, _classCallCheck2["default"])(this, handleMessage);
  }
  return (0, _createClass2["default"])(handleMessage, [{
    key: "getUsers",
    value: function () {
      var _getUsers = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee7(id) {
        var allUsers, userRes;
        return _regenerator["default"].wrap(function _callee7$(_context7) {
          while (1) switch (_context7.prev = _context7.next) {
            case 0:
              _context7.next = 2;
              return _User["default"].find();
            case 2:
              allUsers = _context7.sent;
              userRes = [];
              return _context7.abrupt("return", Promise.all(allUsers.map( /*#__PURE__*/function () {
                var _ref6 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee6(user) {
                  var firstUnseenMessage;
                  return _regenerator["default"].wrap(function _callee6$(_context6) {
                    while (1) switch (_context6.prev = _context6.next) {
                      case 0:
                        if (!(user._id + "" != id + "")) {
                          _context6.next = 7;
                          break;
                        }
                        _context6.next = 3;
                        return _Message["default"].findOne({
                          $and: [{
                            seen: false
                          }, {
                            from: user._id
                          }, {
                            to: id
                          }]
                        });
                      case 3:
                        firstUnseenMessage = _context6.sent;
                        if (firstUnseenMessage) {
                          user._doc["newMessage"] = true;
                        } else {
                          user._doc["newMessage"] = false;
                        }
                        user._doc["select"] = false;
                        userRes.push(user);
                      case 7:
                      case "end":
                        return _context6.stop();
                    }
                  }, _callee6);
                }));
                return function (_x7) {
                  return _ref6.apply(this, arguments);
                };
              }())).then(function (obj) {
                return userRes;
              }));
            case 5:
            case "end":
              return _context7.stop();
          }
        }, _callee7);
      }));
      function getUsers(_x6) {
        return _getUsers.apply(this, arguments);
      }
      return getUsers;
    }()
  }]);
}(); //middleware 
app.use((0, _cors["default"])({
  origin: "*"
}));
app.use((0, _morgan["default"])("dev"));
app.use(_express["default"].json({
  limit: "50mb"
}));

//message apis

app.post("/get-message-users", middleware.handleUserAuth, /*#__PURE__*/function () {
  var _ref7 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee8(req, res) {
    var userObj, messageHandler, users;
    return _regenerator["default"].wrap(function _callee8$(_context8) {
      while (1) switch (_context8.prev = _context8.next) {
        case 0:
          userObj = req.auth;
          messageHandler = new handleMessage();
          _context8.next = 4;
          return messageHandler.getUsers(userObj._id);
        case 4:
          users = _context8.sent;
          res.status(200).json({
            success: true,
            data: users
          });
        case 6:
        case "end":
          return _context8.stop();
      }
    }, _callee8);
  }));
  return function (_x8, _x9) {
    return _ref7.apply(this, arguments);
  };
}());
app.post("/get-messages", middleware.handleUserAuth, /*#__PURE__*/function () {
  var _ref8 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee9(req, res) {
    var to, userObj, identity, reverseIdentity, allMessages, ids, ok, updateIds;
    return _regenerator["default"].wrap(function _callee9$(_context9) {
      while (1) switch (_context9.prev = _context9.next) {
        case 0:
          to = req.body.to;
          userObj = req.auth;
          identity = "".concat(to, "-").concat(userObj.id);
          reverseIdentity = "".concat(userObj.id, "-").concat(to);
          if (!to) {
            _context9.next = 16;
            break;
          }
          _context9.next = 7;
          return _Message["default"].find({
            identifier: {
              $in: [identity, reverseIdentity]
            }
          });
        case 7:
          allMessages = _context9.sent;
          if (!allMessages.length) {
            _context9.next = 15;
            break;
          }
          ids = allMessages.filter(function (obj) {
            if (obj.seen === false) {
              console.log("here : ", obj._id);
              return obj._id + "";
            }
          });
          if (!ids.length) {
            _context9.next = 15;
            break;
          }
          ok = ids.filter(function (obj) {
            return obj.to + "" == userObj._id + "";
          }); // console.log("ok :: ", ok);
          updateIds = ok.map(function (obj) {
            return obj.id;
          });
          _context9.next = 15;
          return _Message["default"].updateMany({
            _id: {
              $in: updateIds
            }
          }, {
            seen: true
          }, {
            multi: true
          });
        case 15:
          res.status(200).json({
            success: true,
            data: allMessages
          });
        case 16:
        case "end":
          return _context9.stop();
      }
    }, _callee9);
  }));
  return function (_x10, _x11) {
    return _ref8.apply(this, arguments);
  };
}());
app.post("/create-group", middleware.handleUserAuth, middleware.handleGroupCreation, /*#__PURE__*/function () {
  var _ref9 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee10(req, res) {
    var userObj, _req$group, name, avatar, users, allUsers, groupId, createAt;
    return _regenerator["default"].wrap(function _callee10$(_context10) {
      while (1) switch (_context10.prev = _context10.next) {
        case 0:
          userObj = req.auth;
          _req$group = req.group, name = _req$group.name, avatar = _req$group.avatar, users = _req$group.users;
          allUsers = [].concat((0, _toConsumableArray2["default"])(users), [{
            id: userObj._id + "",
            name: userObj.name,
            avatar: userObj.avatar,
            email: userObj.email
          }]);
          groupId = uuidv4();
          createAt = (0, _moment["default"])(new Date()).format("MMMM Do YYYY");
          _Group["default"].create({
            name: name,
            avatar: avatar,
            users: allUsers,
            groupId: groupId,
            admin: userObj._id,
            createAt: createAt
          }).then(function (obj) {
            res.json({
              success: true,
              note: "group created successfully",
              data: obj
            });
          })["catch"](function (err) {
            res.status(403).json({
              success: false,
              err: err,
              note: "error occurred"
            });
          });
        case 6:
        case "end":
          return _context10.stop();
      }
    }, _callee10);
  }));
  return function (_x12, _x13) {
    return _ref9.apply(this, arguments);
  };
}());
app.post("/get-groups", middleware.handleUserAuth, /*#__PURE__*/function () {
  var _ref10 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee11(req, res) {
    var userOBj, groups;
    return _regenerator["default"].wrap(function _callee11$(_context11) {
      while (1) switch (_context11.prev = _context11.next) {
        case 0:
          userOBj = req.auth;
          _context11.next = 3;
          return _Group["default"].find({
            users: {
              $elemMatch: {
                id: userOBj._id + ""
              }
            }
          });
        case 3:
          groups = _context11.sent;
          res.json({
            success: true,
            data: groups
          });
        case 5:
        case "end":
          return _context11.stop();
      }
    }, _callee11);
  }));
  return function (_x14, _x15) {
    return _ref10.apply(this, arguments);
  };
}());
app.post("/get-group-messages", middleware.handleUserAuth, /*#__PURE__*/function () {
  var _ref11 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee12(req, res) {
    var groupId, userObj, allMessages, ids, ok, updateIds;
    return _regenerator["default"].wrap(function _callee12$(_context12) {
      while (1) switch (_context12.prev = _context12.next) {
        case 0:
          console.log(req.body);
          groupId = req.body.groupId;
          userObj = req.auth;
          if (!groupId) {
            _context12.next = 18;
            break;
          }
          _context12.next = 6;
          return _Message["default"].find({
            $and: [{
              groupId: groupId
            }]
          });
        case 6:
          allMessages = _context12.sent;
          console.log(allMessages);
          if (!allMessages.length) {
            _context12.next = 15;
            break;
          }
          ids = allMessages.filter(function (obj) {
            if (obj.seen === false) {
              console.log("here : ", obj._id);
              return obj._id + "";
            }
          });
          if (!ids.length) {
            _context12.next = 15;
            break;
          }
          ok = ids.filter(function (obj) {
            return obj.groupId + "" == groupId + "";
          }); // console.log("ok :: ", ok);
          updateIds = ok.map(function (obj) {
            return obj.id;
          });
          _context12.next = 15;
          return _Message["default"].updateMany({
            _id: {
              $in: updateIds
            }
          }, {
            seen: true
          }, {
            multi: true
          });
        case 15:
          res.status(200).json({
            success: true,
            data: allMessages
          });
          _context12.next = 19;
          break;
        case 18:
          res.status(403).json({
            success: false,
            note: "please send group id"
          });
        case 19:
        case "end":
          return _context12.stop();
      }
    }, _callee12);
  }));
  return function (_x16, _x17) {
    return _ref11.apply(this, arguments);
  };
}());
app.post("/exit-group", middleware.handleUserAuth, /*#__PURE__*/function () {
  var _ref12 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee13(req, res) {
    var user, groupId, groups, otherUsers;
    return _regenerator["default"].wrap(function _callee13$(_context13) {
      while (1) switch (_context13.prev = _context13.next) {
        case 0:
          user = req.auth;
          groupId = req.body.groupId;
          if (!groupId) {
            _context13.next = 20;
            break;
          }
          _context13.next = 5;
          return _Group["default"].findById(groupId);
        case 5:
          groups = _context13.sent;
          if (!groups) {
            _context13.next = 17;
            break;
          }
          if (!(groups.admin + "" != user._id + "" || groups.users.length == 1)) {
            _context13.next = 14;
            break;
          }
          otherUsers = groups.users.filter(function (obj) {
            return obj.id != user._id;
          });
          _context13.next = 11;
          return _Group["default"].findByIdAndUpdate(groupId, {
            users: otherUsers
          });
        case 11:
          res.status(200).json({
            success: true,
            note: "group exited success full"
          });
          _context13.next = 15;
          break;
        case 14:
          res.status(403).json({
            success: false,
            note: "Admin cannot leave group "
          });
        case 15:
          _context13.next = 18;
          break;
        case 17:
          res.status(403).json({
            success: false,
            note: "group Not Found"
          });
        case 18:
          _context13.next = 21;
          break;
        case 20:
          res.status(403).json({
            success: false,
            note: "please send group id"
          });
        case 21:
        case "end":
          return _context13.stop();
      }
    }, _callee13);
  }));
  return function (_x18, _x19) {
    return _ref12.apply(this, arguments);
  };
}());
app.post("/kick-group-member", middleware.handleUserAuth, /*#__PURE__*/function () {
  var _ref13 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee14(req, res) {
    var user, _req$body, groupId, userId, groups, otherUsers;
    return _regenerator["default"].wrap(function _callee14$(_context14) {
      while (1) switch (_context14.prev = _context14.next) {
        case 0:
          user = req.auth;
          _req$body = req.body, groupId = _req$body.groupId, userId = _req$body.userId;
          if (!groupId) {
            _context14.next = 24;
            break;
          }
          if (!(userId != user._id)) {
            _context14.next = 21;
            break;
          }
          _context14.next = 6;
          return _Group["default"].findById(groupId);
        case 6:
          groups = _context14.sent;
          if (!(groups.admin + "" == user._id + "")) {
            _context14.next = 18;
            break;
          }
          if (!groups) {
            _context14.next = 15;
            break;
          }
          otherUsers = groups.users.filter(function (obj) {
            return obj.id != userId;
          });
          _context14.next = 12;
          return _Group["default"].findByIdAndUpdate(groupId, {
            users: otherUsers
          });
        case 12:
          res.status(200).json({
            success: true,
            note: "member kicked success full"
          });
          _context14.next = 16;
          break;
        case 15:
          res.status(403).json({
            success: false,
            note: "group Not Found"
          });
        case 16:
          _context14.next = 19;
          break;
        case 18:
          res.status(403).json({
            success: false,
            note: "permission denied"
          });
        case 19:
          _context14.next = 22;
          break;
        case 21:
          res.status(403).json({
            success: false,
            note: "admin cannot kicked out"
          });
        case 22:
          _context14.next = 25;
          break;
        case 24:
          res.status(403).json({
            success: false,
            note: "please send group id"
          });
        case 25:
        case "end":
          return _context14.stop();
      }
    }, _callee14);
  }));
  return function (_x20, _x21) {
    return _ref13.apply(this, arguments);
  };
}());
app.post("/delete-group", middleware.handleUserAuth, /*#__PURE__*/function () {
  var _ref14 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee15(req, res) {
    var user, groupId, groupFound;
    return _regenerator["default"].wrap(function _callee15$(_context15) {
      while (1) switch (_context15.prev = _context15.next) {
        case 0:
          user = req.auth;
          groupId = req.body.groupId;
          _context15.next = 4;
          return _Group["default"].findById(groupId);
        case 4:
          groupFound = _context15.sent;
          if (groupFound) {
            if (groupFound.admin + "" == "" + user._id) {
              _Group["default"].findByIdAndDelete(groupId).then(function (val) {
                if (val) {
                  res.status(200).json({
                    success: true,
                    note: "Group deleted success full"
                  });
                } else {
                  res.status(403).json({
                    success: false,
                    note: "something went wrong"
                  });
                }
              })["catch"](function (err) {
                res.status(403).json({
                  success: false,
                  err: err,
                  note: "error occurred"
                });
              });
            } else {
              res.status(403).json({
                success: false,
                note: "permission denied"
              });
            }
          } else {
            res.status(403).json({
              success: false,
              note: "group Not Found"
            });
          }
        case 6:
        case "end":
          return _context15.stop();
      }
    }, _callee15);
  }));
  return function (_x22, _x23) {
    return _ref14.apply(this, arguments);
  };
}());
app.post("/get-other-users", middleware.handleUserAuth, /*#__PURE__*/function () {
  var _ref15 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee16(req, res) {
    var groupId, userObj, groupObj, users, groupMembers, userArr, j, i;
    return _regenerator["default"].wrap(function _callee16$(_context16) {
      while (1) switch (_context16.prev = _context16.next) {
        case 0:
          groupId = req.body.groupId;
          userObj = req.auth;
          _context16.next = 4;
          return _Group["default"].findById(groupId);
        case 4:
          groupObj = _context16.sent;
          _context16.next = 7;
          return _User["default"].find();
        case 7:
          users = _context16.sent;
          if (groupObj) {
            groupMembers = groupObj.users;
            userArr = users;
            for (j = 0; j < groupMembers.length; j++) {
              for (i = 0; i < userArr.length; i++) {
                if (groupMembers[j].id == userArr[i]._id) {
                  // arr2[i]=null 
                  userArr.splice(i, 1);
                }
              }
            }
            res.status(200).json({
              success: true,
              data: userArr
            });
          } else {
            res.status(403).json({
              success: false,
              note: "group not found"
            });
          }
        case 9:
        case "end":
          return _context16.stop();
      }
    }, _callee16);
  }));
  return function (_x24, _x25) {
    return _ref15.apply(this, arguments);
  };
}());
app.post("/add-users-to-group", middleware.handleUserAuth, /*#__PURE__*/function () {
  var _ref16 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee18(req, res) {
    var userObj, _req$body2, users, groupId, GroupExist, groupUsers;
    return _regenerator["default"].wrap(function _callee18$(_context18) {
      while (1) switch (_context18.prev = _context18.next) {
        case 0:
          userObj = req.auth;
          _req$body2 = req.body, users = _req$body2.users, groupId = _req$body2.groupId;
          _context18.next = 4;
          return _Group["default"].findById(groupId);
        case 4:
          GroupExist = _context18.sent;
          if (GroupExist) {
            groupUsers = GroupExist.users;
            users.map(function (user) {
              groupUsers.push(user);
            });
            _Group["default"].findByIdAndUpdate(groupId, {
              users: groupUsers
            }).then( /*#__PURE__*/function () {
              var _ref17 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee17(obj) {
                var groupObj;
                return _regenerator["default"].wrap(function _callee17$(_context17) {
                  while (1) switch (_context17.prev = _context17.next) {
                    case 0:
                      _context17.next = 2;
                      return _Group["default"].findById(groupId);
                    case 2:
                      groupObj = _context17.sent;
                      res.status(200).json({
                        success: true,
                        data: groupObj,
                        note: "user Added Success full"
                      });
                    case 4:
                    case "end":
                      return _context17.stop();
                  }
                }, _callee17);
              }));
              return function (_x28) {
                return _ref17.apply(this, arguments);
              };
            }())["catch"](function (err) {
              res.status(403).json({
                success: false,
                err: err,
                note: "error occurred"
              });
            });
          } else {
            res.status(403).json({
              success: false,
              note: "group not found"
            });
          }
        case 6:
        case "end":
          return _context18.stop();
      }
    }, _callee18);
  }));
  return function (_x26, _x27) {
    return _ref16.apply(this, arguments);
  };
}());
app.post("/update-group", middleware.handleUserAuth, /*#__PURE__*/function () {
  var _ref18 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee20(req, res) {
    var userObj, _req$body3, name, avatar, groupId, GroupExist;
    return _regenerator["default"].wrap(function _callee20$(_context20) {
      while (1) switch (_context20.prev = _context20.next) {
        case 0:
          userObj = req.auth;
          _req$body3 = req.body, name = _req$body3.name, avatar = _req$body3.avatar, groupId = _req$body3.groupId;
          _context20.next = 4;
          return _Group["default"].findById(groupId);
        case 4:
          GroupExist = _context20.sent;
          if (GroupExist) {
            if (GroupExist.admin + "" == userObj._id) {
              _Group["default"].findByIdAndUpdate(groupId, {
                name: name,
                avatar: avatar
              }).then( /*#__PURE__*/function () {
                var _ref19 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee19(obj) {
                  var groupObj;
                  return _regenerator["default"].wrap(function _callee19$(_context19) {
                    while (1) switch (_context19.prev = _context19.next) {
                      case 0:
                        _context19.next = 2;
                        return _Group["default"].findById(groupId);
                      case 2:
                        groupObj = _context19.sent;
                        res.status(200).json({
                          success: true,
                          data: groupObj,
                          note: "group updated Success full"
                        });
                      case 4:
                      case "end":
                        return _context19.stop();
                    }
                  }, _callee19);
                }));
                return function (_x31) {
                  return _ref19.apply(this, arguments);
                };
              }())["catch"](function (err) {
                res.status(403).json({
                  success: false,
                  err: err,
                  note: "error occurred"
                });
              });
            } else {
              res.status(403).json({
                success: false,
                note: "permission denied"
              });
            }
          } else {
            res.status(403).json({
              success: false,
              note: "group not found"
            });
          }
        case 6:
        case "end":
          return _context20.stop();
      }
    }, _callee20);
  }));
  return function (_x29, _x30) {
    return _ref18.apply(this, arguments);
  };
}());
var _default = exports["default"] = {
  io: io,
  server: server,
  app: app
};