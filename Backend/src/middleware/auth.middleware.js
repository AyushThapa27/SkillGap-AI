const jwt = require("jsonwebtoken");
const TokenBlackList = require("../models/blacklist.model.js");

async function authUser(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    console.log(req.user);
    return res.status(401).json({
      message: "token not provided",
    });
  }

  try {
    const isTokenBlacklisted = await TokenBlackList.findOne({ token });
    if (isTokenBlacklisted) {
      return res.status(401).json({
        message: "Token is InValid",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // console.log(decoded);
    req.user = decoded;

    next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid Token",
    });
  }
}

module.exports = { authUser };
