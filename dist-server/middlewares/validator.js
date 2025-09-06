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
var _jsonwebtoken = _interopRequireDefault(require("jsonwebtoken"));
var _User = _interopRequireDefault(require("../models/User"));
function emailValidator(email) {
  var regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return regex.test(email);
}
var userAuthValidator = /*#__PURE__*/function () {
  function userAuthValidator() {
    (0, _classCallCheck2["default"])(this, userAuthValidator);
  }
  return (0, _createClass2["default"])(userAuthValidator, [{
    key: "handleLogin",
    value: function handleLogin(req, res, next) {
      try {
        var _req$body = req.body,
          email = _req$body.email,
          password = _req$body.password;
        if (email && password) {
          if (emailValidator(email)) {
            req.user = req.body;
            next();
          } else {
            res.status(404).json({
              success: false,
              note: "enter valid email please"
            });
          }
        } else if (!email) {
          res.status(404).json({
            success: false,
            note: "enter email please"
          });
        } else if (!password) {
          res.status(404).json({
            success: false,
            note: "enter password please"
          });
        }
      } catch (err) {
        res.status(500).json({
          success: false,
          note: "error ocurred",
          err: err
        });
      }
    }
  }, {
    key: "handleRegister",
    value: function handleRegister(req, res, next) {
      try {
        var _req$body2 = req.body,
          name = _req$body2.name,
          email = _req$body2.email,
          password = _req$body2.password,
          avatar = _req$body2.avatar;
        if (name && email && password && avatar) {
          if (emailValidator(email)) {
            req.user = req.body;
            next();
          } else {
            res.status(404).json({
              success: false,
              note: "enter valid email please"
            });
          }
        } else if (!avatar) {
          res.status(404).json({
            success: false,
            note: "enter avatar please"
          });
        } else if (!name) {
          res.status(404).json({
            success: false,
            note: "enter name please"
          });
        } else if (!email) {
          res.status(404).json({
            success: false,
            note: "enter email please"
          });
        } else {
          res.status(404).json({
            success: false,
            note: "enter password please"
          });
        }
      } catch (err) {
        res.status(500).json({
          success: false,
          note: "error ocurred",
          err: err
        });
      }
    }
  }, {
    key: "getTokenObj",
    value: function getTokenObj(userObj) {
      return {
        _id: userObj._id,
        email: userObj.email
      };
    }
  }, {
    key: "handleUserAuth",
    value: function handleUserAuth(req, res, next) {
      var authHeader = req.headers["authorization"];
      if (authHeader) {
        var headerAuthArray = authHeader.split(" ");
        if (headerAuthArray.length) {
          var token = headerAuthArray[1];
          _jsonwebtoken["default"].verify(token, process.env.JwtSecretKey, /*#__PURE__*/function () {
            var _ref = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee(err, decoded) {
              var userObj;
              return _regenerator["default"].wrap(function _callee$(_context) {
                while (1) switch (_context.prev = _context.next) {
                  case 0:
                    if (err) {
                      console.log("err", err);
                      res.status(403).json({
                        success: false,
                        note: "token was expired"
                      });
                    }
                    _context.next = 3;
                    return _User["default"].findById(decoded._id);
                  case 3:
                    userObj = _context.sent;
                    if (userObj) {
                      req.auth = userObj;
                      console.log(req.body);
                      next();
                    } else {
                      res.status(403).json({
                        success: false,
                        note: "user not found"
                      });
                    }
                  case 5:
                  case "end":
                    return _context.stop();
                }
              }, _callee);
            }));
            return function (_x, _x2) {
              return _ref.apply(this, arguments);
            };
          }());
        } else {
          res.status(403).json({
            success: false,
            note: "please add token in header"
          });
        }
      } else {
        res.status(403).json({
          success: false,
          note: "please add headers authorization"
        });
      }
    }
  }, {
    key: "getTokens",
    value: function getTokens(userObj) {
      var secretKey = process.env.JwtSecretKey;
      var refreshKey = process.env.JwtRefreshKey;
      var secretToken = _jsonwebtoken["default"].sign(userObj, secretKey, {
        expiresIn: '7d'
      });
      var refreshToken = _jsonwebtoken["default"].sign(userObj, refreshKey, {
        expiresIn: "30d"
      });
      return {
        secretToken: secretToken,
        refreshToken: refreshToken
      };
    }
  }, {
    key: "handleGroupCreation",
    value: function handleGroupCreation(req, res, next) {
      try {
        var _req$body3 = req.body,
          name = _req$body3.name,
          users = _req$body3.users;
        if (name && users) {
          req.group = req.body;
          next();
        } else if (!name) {
          res.status(404).json({
            success: false,
            note: "enter name please"
          });
        } else if (!users) {
          res.status(404).json({
            success: false,
            note: "enter users please"
          });
        }
      } catch (err) {
        res.status(500).json({
          success: false,
          note: "error ocurred",
          err: err
        });
      }
    }
  }]);
}();
var _default = exports["default"] = {
  userAuthValidator: userAuthValidator
};