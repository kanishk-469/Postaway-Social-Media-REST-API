import ApplicationError from "../../errorHandling/applicationError.js";
import UserModel, { users } from "./user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export default class UserController {
  constructor() {
    this.userModel = new UserModel();
  }

  /* To retrieve all users which are registered */
  getAllUsers(req, res) {
    try {
      const allUsers = UserModel.GetAllUser();
      return res.send(allUsers);
    } catch (err) {
      console.log(err);
      throw new ApplicationError("Something went wrong inside controller", 500);
    }
  }

  /*register new user in the system*/
  async register(req, res, next) {
    try {
      /*These name , email , password is already validated by validation.middleware.js file*/
      const { name, email, password } = req.body;

      ///check if email is also present
      const allusers = UserModel.GetAllUser();

      const isEmailExist = allusers.findIndex((user) => user.email === email);
      if (isEmailExist !== -1) {
        /*status code 409 is for conflict*/
        return res.status(409).json({
          message: "Email is already exists..!!",
        });
      }

      /*Using bcrypt module, a promise based asynchronous task to hashed the password , and then store inside UserModel */
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = this.userModel.register(name, email, hashedPassword);
      return res.status(201).send(newUser);
    } catch (err) {
      next(err); // passing err to the Application/Entry level Error handler is in server.js file
      // console.log(err);
      // throw new ApplicationError("Something went wrong inside controller", 500);
    }
  }

  /*login user, which is already exist in the system/app */
  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      // console.log(email, password);
      const foundPassFromUsersArray = this.userModel.login(email);

      const isMatch = await bcrypt.compare(
        password,
        foundPassFromUsersArray.password
      );

      if (!isMatch) {
        // return res.status(400).send("Please write the correct password!!");
        throw new ApplicationError("Please write the correct password!!", 400);
      } else {
        /////1. Create JWT Token using jsonwebtoken package | payload , secretKey , options like expireIn etc
        const token = jwt.sign(
          {
            userId: foundPassFromUsersArray.id,
            email: foundPassFromUsersArray.email,
          },
          process.env.JWT_SECRET_KEY,
          { expiresIn: "1h" }
        );
        console.log("JWT Token: -", token);

        ////2. Send back token to the client
        return res.status(200).json({
          token: token,
          message: "Login Successful...!",
          user: foundPassFromUsersArray,
        });
      }
    } catch (err) {
      // console.log(err);
      ///passing error to error middleware at server.js file
      next(err);
      // throw new ApplicationError("Something went wrong inside controller", 500);
    }
  }

  /*logout user which is already exist in the system, using JWT 
  Token concept, session won't work in this case*/
  logout(req, res) {
    // const token = req.headers.authorization?.split(" ")[1];
    const token = req.headers["authorization"];

    if (token) {
      tokenBlacklist.push(token); // push to in-memory or Redis blacklist
    }
    res.status(200).json({ message: "Logged out successfully" });
  }
}
