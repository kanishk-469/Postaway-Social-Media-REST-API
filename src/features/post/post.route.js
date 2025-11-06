import express from "express";
import PostController from "./post.controller.js";
import fileUpload from "../../middleware/fileUpload.middleware.js";
import jwtAuthentication from "../../middleware/authJwt.middleware.js";
import loggerMiddleware from "../../middleware/logger.middleware.js";

export const postRouter = express.Router();
const postController = new PostController();

postRouter.get("/", (req, res) => postController.getAllPost(req, res));

postRouter.get("/post/:postId", (req, res, next) =>
  postController.getPostById(req, res, next)
);
postRouter.post(
  "/",
  jwtAuthentication,
  fileUpload.single("image"),
  (req, res) => postController.postABlog(req, res)
);

postRouter.get("/user/:userId", jwtAuthentication, (req, res) =>
  postController.getPostByUserId(req, res)
);

postRouter.put(
  "/:postId",
  jwtAuthentication,
  fileUpload.single("imageUrl"),
  (req, res) => postController.updatePostById(req, res)
);

postRouter.delete("/:postId", jwtAuthentication, (req, res) =>
  postController.deletePostById(req, res)
);
