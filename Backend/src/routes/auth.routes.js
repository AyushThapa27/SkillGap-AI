const { Router } = require("express");
const {
  registerUserController,
  loginUserController,
  logoutUserController,
  getMeController,
} = require("../controllers/auth.controller.js");

const { authUser } = require("../middleware/auth.middleware.js");

const authRouter = Router();

//Register new User
authRouter.post("/register", registerUserController);

//Login User
authRouter.post("/login", loginUserController);

//logout User
authRouter.get("/logout", logoutUserController);

//get current logged in user
authRouter.get("/get-me", authUser, getMeController);

module.exports = authRouter;
