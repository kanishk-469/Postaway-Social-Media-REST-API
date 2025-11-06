import ApplicationError from "../../errorHandling/applicationError.js";
import { posts } from "../post/post.model.js";
import LikeModel, { likes } from "./like.model.js";

export default class LikeController {
  constructor() {
    this.likeModel = new LikeModel();
  }

  /*Creating new like to a specific post by using it's postId*/
  addLike(req, res) {
    try {
      const { postId } = req.params;
      const userId = req.userId; //From JWT Token

      // If not authenticated
      if (!userId) {
        return res.status(401).json({ error: "User must be logged in." });
      }

      /*FIND THE POST BY ID, 
      The first element in the array that satisfies the callback condition.
      If no element matches, it returns undefined.
      */
      const post = posts.find((post) => post.id == postId);
      if (!post) {
        return res.status(404).json({ error: "Post not found..!" });
      }

      // Check if already liked
      const existingLike = likes.find(
        (like) => like.postId == postId && like.userId == userId
      );
      if (existingLike) {
        return res.status(409).json({ error: "Already liked this post." });
      } else {
        ///Add new like
        const newLike = this.likeModel.addLike(postId, userId);

        if (!newLike) {
          return res
            .status(404)
            .send("No like associated with this postId, Like not found.!");
        }

        return res.status(200).send(newLike);
      }
    } catch (err) {
      console.log(err);
      throw new ApplicationError("Something went wrong inside Controller", 500);
    }
  }

  /*toggle like*/
  toggleLike(req, res) {
    try {
      const { postId } = req.params;
      const userId = req.userId;

      // If not authenticated
      if (!userId) {
        return res.status(401).json({ error: "User must be logged in." });
      }
      /// Check whether post id available or not
      const post = posts.find((post) => post.id == postId);
      if (!post) {
        return res.status(404).json({ error: "Post not found." });
      }

      const existingLike = this.likeModel.findLike(postId, userId);

      if (existingLike) {
        const removed = this.likeModel.removeLike(postId, userId);
        return res.status(200).json({ message: "Unliked", like: removed });
      } else {
        const added = this.likeModel.addLike(postId, userId);
        return res.status(201).json({ message: "Liked", like: added });
      }
    } catch (err) {
      console.log(err);
      throw new ApplicationError("Something went wrong inside Controller", 500);
    }
  }

  /*Get all likes for a specific post */
  getAllLikesByPostId(req, res) {
    try {
      const { postId } = req.params;
      const userId = req.userId; // from JWT Token

      // If not authenticated
      if (!userId) {
        return res.status(401).json({ error: "User must be logged in." });
      }

      /// Check whether post id available or not
      const post = posts.find((post) => post.id == postId);
      if (!post) {
        return res.status(404).json({ error: "Post not found." });
      }

      const allLikesOnAPost = this.likeModel.getAllLikesByPostId(postId);
      if (allLikesOnAPost.length == 0) {
        return res.status(404).send("No like associated with this post..!");
      } else {
        return res.status(200).send(allLikesOnAPost);
      }
    } catch (err) {
      console.log(err);
      throw new ApplicationError(
        "Something went wrong insode controller..!",
        500
      );
    }
  }
}
