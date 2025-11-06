import express from "express";
import CommentController from "./comment.controller.js";
import jwtAuthentication from "../../middleware/authJwt.middleware.js";

const commentRouter = express.Router();

const commentController = new CommentController();

commentRouter.post("/post/:postId", jwtAuthentication, (req, res) =>
  commentController.createNewComment(req, res)
);

commentRouter.get("/post/:postId", jwtAuthentication, (req, res) =>
  commentController.getCommentsByPostId(req, res)
);

commentRouter.put("/:commentId", jwtAuthentication, (req, res) =>
  commentController.updateCommentById(req, res)
);

commentRouter.delete("/:commentId", jwtAuthentication, (req, res) =>
  commentController.deleteCommentById(req, res)
);

export default commentRouter;
