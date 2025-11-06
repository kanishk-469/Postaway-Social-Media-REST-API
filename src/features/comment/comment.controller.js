import ApplicationError from "../../errorHandling/applicationError.js";
import PostModel from "../post/post.model.js";
import CommentModel from "./comment.model.js";

export default class CommentController {
  constructor() {
    this.commentModel = new CommentModel();
    this.postModel = new PostModel();
  }

  /* Creating new comment on post , by a specific userId*/
  createNewComment(req, res) {
    try {
      const { postId } = req.params;
      const { content } = req.body;
      const userId = req.userId; // from JWT Token
      //   console.log(postId, content, userId);
      const newComment = this.commentModel.createNewComment(
        postId,
        userId,
        content
      );
      if (!newComment) {
        return res.status(400).json({ error: "Comment content is required." });
      }

      // If not authenticated
      if (!userId) {
        return res.status(401).json({ error: "User must be logged in." });
      }

      // If post doesn't exist
      const post = PostModel.GetPostById(postId);
      if (!post) {
        return res.status(404).json({ error: "Post not found." });
      }

      return res.status(201).send(newComment);
    } catch (err) {
      console.log(err);
      throw new ApplicationError("Something went wrong inside controller", 500);
    }
  }

  /*Retriving all comments based on postId, on a single post*/
  getCommentsByPostId(req, res) {
    try {
      const { postId } = req.params;
      const userId = req.userId; // from JWT Token
      console.log(postId, userId);

      // If not authenticated
      if (!userId) {
        return res.status(401).json({ error: "User must be logged in." });
      }

      const allComments = this.commentModel.getCommentsByPostId(postId);

      // Check if no comments are found
      if (!allComments || allComments.length === 0) {
        return res
          .status(404)
          .json({ error: "No comments found for this post." });
      }

      return res.status(200).send(allComments);
    } catch (err) {
      console.log(err);
      throw new ApplicationError("Something went wrong inside controller", 500);
    }
  }

  /*Update comment by using commentId, also userId and new comment content*/
  updateCommentById(req, res) {
    try {
      const { commentId } = req.params;
      const { content } = req.body;
      const userId = req.userId;

      // If not authenticated
      if (!userId) {
        return res.status(401).json({ error: "User must be logged in." });
      }

      const updatedComment = this.commentModel.updateCommentById(
        commentId,
        userId,
        content
      );
      if (!updatedComment) {
        return res.status(404).send("Comment not found");
      }

      return res.status(201).send(updatedComment);
    } catch (err) {
      console.log(err);
      throw new ApplicationError("Something went wrong inside controller", 500);
    }
  }

  /*deleting comment on a specific post, use commentId and userId, commentId*/
  deleteCommentById(req, res) {
    try {
      const { commentId } = req.params;
      const userId = req.userId; // Coming From JWT Token

      // If not authenticated
      if (!userId) {
        return res.status(401).json({ error: "User must be logged in." });
      }

      const deletedComment = this.commentModel.deleteCommentById(
        commentId,
        userId
      );

      if (!deletedComment) {
        return res.status(404).send("Comment not found");
      }

      return res.status(200).json({
        message: "Deleted Successfully..!",
        deletedComment: deletedComment,
      });
    } catch (err) {
      console.log(err);
      throw new ApplicationError("Something went wrong inside controller", 500);
    }
  }
}
