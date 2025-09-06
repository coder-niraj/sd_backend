"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime/helpers/createClass"));
var _express = _interopRequireDefault(require("express"));
var _bcrypt = _interopRequireDefault(require("bcrypt"));
var _User = _interopRequireDefault(require("../models/User"));
var _validator = _interopRequireDefault(require("../middlewares/validator"));
//inbuilt modules

//custom modules

//variables
var router = _express["default"].Router();
var middleware = new _validator["default"].userAuthValidator();

//logic 
var Users = /*#__PURE__*/function () {
  function Users(name, email, password, avatar) {
    (0, _classCallCheck2["default"])(this, Users);
    this.name = name;
    this.email = (email + "").toLocaleLowerCase();
    this.password = password;
    this.avatar = avatar;
  }
  return (0, _createClass2["default"])(Users, [{
    key: "userExist",
    value: function () {
      var _userExist = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee(res) {
        var userExistObj;
        return _regenerator["default"].wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _context.next = 2;
              return _User["default"].findOne({
                email: this.email
              });
            case 2:
              userExistObj = _context.sent;
              console.log("userr : ", userExistObj);
              if (userExistObj) {
                userExistObj.password = undefined;
                res.json({
                  success: false,
                  data: userExistObj,
                  note: "user already exist"
                });
              } else {
                res.json({
                  success: true,
                  note: "user not exist"
                });
              }
            case 5:
            case "end":
              return _context.stop();
          }
        }, _callee, this);
      }));
      function userExist(_x) {
        return _userExist.apply(this, arguments);
      }
      return userExist;
    }()
  }, {
    key: "editProfile",
    value: function () {
      var _editProfile = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee3(res) {
        return _regenerator["default"].wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              _User["default"].findOneAndUpdate({
                email: this.email
              }, {
                avatar: this.avatar,
                name: this.name
              }).then( /*#__PURE__*/function () {
                var _ref = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee2(obj) {
                  var resObj, jsonObj, tokens;
                  return _regenerator["default"].wrap(function _callee2$(_context2) {
                    while (1) switch (_context2.prev = _context2.next) {
                      case 0:
                        _context2.next = 2;
                        return _User["default"].findById(obj._id).select({
                          password: 0
                        });
                      case 2:
                        resObj = _context2.sent;
                        jsonObj = middleware.getTokenObj(resObj);
                        tokens = middleware.getTokens(jsonObj);
                        resObj.refreshToken = undefined;
                        resObj._doc["tokens"] = tokens;
                        res.status(200).json({
                          success: true,
                          data: resObj,
                          note: "Profile Updated Successfully"
                        });
                      case 8:
                      case "end":
                        return _context2.stop();
                    }
                  }, _callee2);
                }));
                return function (_x3) {
                  return _ref.apply(this, arguments);
                };
              }())["catch"](function (err) {
                res.status(500).json({
                  success: false,
                  err: err,
                  note: "err occurred"
                });
              });
            case 1:
            case "end":
              return _context3.stop();
          }
        }, _callee3, this);
      }));
      function editProfile(_x2) {
        return _editProfile.apply(this, arguments);
      }
      return editProfile;
    }()
  }, {
    key: "register",
    value: function () {
      var _register = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee4(res) {
        var userExistObj, salt, encPass;
        return _regenerator["default"].wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              _context4.next = 2;
              return _User["default"].findOne({
                email: this.email
              });
            case 2:
              userExistObj = _context4.sent;
              if (userExistObj) {
                _context4.next = 14;
                break;
              }
              _context4.next = 6;
              return _bcrypt["default"].genSaltSync(6);
            case 6:
              salt = _context4.sent;
              _context4.next = 9;
              return _bcrypt["default"].hash(this.password, salt);
            case 9:
              encPass = _context4.sent;
              this.password = encPass;
              _User["default"].create(this).then(function (userObj) {
                console.log("here : ", userObj);
                var obj = middleware.getTokenObj(userObj);
                var tokens = middleware.getTokens(obj);
                userObj.password = undefined;
                userObj._doc["tokens"] = tokens;
                _User["default"].findByIdAndUpdate(userObj._id, {
                  refreshToken: tokens.refreshToken
                }).then(function () {
                  res.status(200).json({
                    success: true,
                    data: userObj
                  });
                })["catch"](function (err) {
                  res.status(500).json({
                    success: false,
                    err: err,
                    note: "err occurred"
                  });
                });
              })["catch"](function (err) {
                res.status(500).json({
                  success: false,
                  err: err,
                  note: "err occurred"
                });
              });
              _context4.next = 16;
              break;
            case 14:
              userExistObj.password = undefined;
              res.json({
                success: false,
                data: userExistObj,
                note: "user already exist"
              });
            case 16:
            case "end":
              return _context4.stop();
          }
        }, _callee4, this);
      }));
      function register(_x4) {
        return _register.apply(this, arguments);
      }
      return register;
    }()
  }, {
    key: "login",
    value: function () {
      var _login = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee5(res) {
        var userExistObj, comparePass, obj, tokens;
        return _regenerator["default"].wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              _context5.next = 2;
              return _User["default"].findOne({
                email: this.email
              });
            case 2:
              userExistObj = _context5.sent;
              if (!userExistObj) {
                _context5.next = 10;
                break;
              }
              _context5.next = 6;
              return _bcrypt["default"].compare(this.password, userExistObj.password);
            case 6:
              comparePass = _context5.sent;
              if (comparePass) {
                obj = middleware.getTokenObj(userExistObj);
                tokens = middleware.getTokens(obj);
                userExistObj.password = undefined;
                userExistObj.refreshToken = undefined;
                userExistObj._doc["tokens"] = tokens;
                _User["default"].findByIdAndUpdate(userExistObj._id, {
                  refreshToken: tokens.refreshToken
                }).then(function () {
                  res.status(200).json({
                    success: true,
                    data: userExistObj
                  });
                })["catch"](function (err) {
                  res.status(500).json({
                    success: false,
                    err: err,
                    note: "err occurred"
                  });
                });
              } else {
                res.json({
                  success: false,
                  note: "password incorrect"
                });
              }
              _context5.next = 11;
              break;
            case 10:
              res.json({
                success: false,
                note: "user not exist"
              });
            case 11:
            case "end":
              return _context5.stop();
          }
        }, _callee5, this);
      }));
      function login(_x5) {
        return _login.apply(this, arguments);
      }
      return login;
    }()
  }]);
}(); //controllers
router.post("/register", middleware.handleRegister, /*#__PURE__*/function () {
  var _ref2 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee6(req, res) {
    var _req$user, name, email, password, avatar, user;
    return _regenerator["default"].wrap(function _callee6$(_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          _req$user = req.user, name = _req$user.name, email = _req$user.email, password = _req$user.password, avatar = _req$user.avatar;
          user = new Users(name, email, password, avatar);
          _context6.next = 4;
          return user.register(res);
        case 4:
        case "end":
          return _context6.stop();
      }
    }, _callee6);
  }));
  return function (_x6, _x7) {
    return _ref2.apply(this, arguments);
  };
}());
router.post("/login", middleware.handleLogin, function (req, res) {
  var _req$user2 = req.user,
    email = _req$user2.email,
    password = _req$user2.password;
  var user = new Users(null, email, password);
  user.login(res);
});
router.post("/edit-profile", middleware.handleUserAuth, function (req, res) {
  var _req$body = req.body,
    name = _req$body.name,
    email = _req$body.email,
    avatar = _req$body.avatar;
  var userObj = req.auth;
  var user = new Users(name, userObj.email, null, avatar);
  user.editProfile(res);
});
router.post("/user-exist", function (req, res) {
  var email = req.body.email;
  var user = new Users(null, email);
  user.userExist(res);
});
var _default = exports["default"] = router;