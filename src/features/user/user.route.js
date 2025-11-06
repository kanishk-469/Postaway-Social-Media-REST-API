import express from "express";
import UserController from "./user.controller.js";
import { validateUser } from "../../middleware/validation.middleware.js";

export const userRouter = express.Router();
const userController = new UserController();

// RESTful API
userRouter.get("/", (req, res) => userController.getAllUsers(req, res));

userRouter.post("/register", validateUser("register"), (req, res) =>
  userController.register(req, res)
);

userRouter.post("/login", validateUser("login"), (req, res, next) =>
  userController.login(req, res, next)
);

userRouter.post("/logout", (req, res) => userController.logout(req, res));
