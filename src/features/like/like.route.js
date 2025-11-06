import express from "express";
import LikeController from "./like.controller.js";
import jwtAuthentication from "../../middleware/authJwt.middleware.js";

const likeRouter = express.Router();
const likeController = new LikeController();

/* route to create a new like/ or creating a new resource on the server*/
likeRouter.post("/:postId", jwtAuthentication, (req, res) =>
  likeController.addLike(req, res)
);

/*route for toggle like*/
likeRouter.get("/toggle/:postId", jwtAuthentication, (req, res) =>
  likeController.toggleLike(req, res)
);

/*Get all likes on a specific post*/
likeRouter.get("/:postId", jwtAuthentication, (req, res) =>
  likeController.getAllLikesByPostId(req, res)
);
export default likeRouter;
