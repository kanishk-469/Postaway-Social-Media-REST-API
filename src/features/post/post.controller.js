import ApplicationError from "../../errorHandling/applicationError.js";
import PostModel from "./post.model.js";

export default class PostController {
  constructor() {
    this.postModel = new PostModel();
  }

  /// To retrieve all posts
  getAllPost(req, res) {
    try {
      const allPosts = PostModel.GetAllPost();
      //// Used .map method to extract only caption and imageUrl
      //   const filteredPosts = allPosts.map((post) => ({
      //     caption: post.caption,
      //     imageUrl: post.imageUrl,
      //   }));
      //   console.log(filteredPosts);
      //   return res.status(200).json(filteredPosts);

      return res.status(200).json(allPosts);
    } catch (err) {
      console.log(err);
      throw new ApplicationError("Something went wrong inside controller", 500);
      //   return res.status(500).json({ message: "Internal Server Error" });
    }
  }

  /// To retrieve single post from their id
  getPostById(req, res, next) {
    try {
      const { postId } = req.params;
      const foundPost = PostModel.GetPostById(postId);

      // if (!foundPost) {
      //   res.status(404).json({
      //     postId: postId,
      //     message: "No post is associated with post id :" + postId,
      //   });
      // }
      res.status(200).send(foundPost);
    } catch (err) {
      // console.log(err);
      next(err); // i am using special express error middleware handler at server.js file
    }
  }

  /*Posting a new blog with caption and image file*/
  postABlog(req, res, next) {
    try {
      const { caption } = req.body;
      const image = req.file ? req.file.filename : null;
      const userId = req.userId; // from JWT Token
      console.log(userId, caption, image);

      const newPost = this.postModel.postBlog(userId, caption, image);
      return res.status(201).send(newPost);
    } catch (err) {
      next(err);
      // console.log(err);
      // throw new ApplicationError("Something went wrong inside controller", 500);
    }
  }

  /*Retrieving all the posts based on a specific user by using userId credential*/
  getPostByUserId(req, res) {
    try {
      const { userId } = req.params;
      const usrId = req.userId; // from token

      console.log("from req parameters", userId);
      console.log("from JWT Token", usrId);
      const allPost = this.postModel.getPostByUserId(usrId);
      if (!allPost) {
        return res.status(404).send("There is no post related to this User..!");
      }
      return res.status(200).send(allPost);
    } catch (err) {
      console.log(err);
      throw new ApplicationError("Something went wrong inside controller", 500);
    }
  }

  /*update post by it's id */
  updatePostById(req, res) {
    try {
      const { caption } = req.body;
      const imageUrl = req.file ? req.file.filename : null;
      const { postId } = req.params;
      const userId = req.userId; // from JWT Token
      const updatedPost = this.postModel.updatePostById(
        postId,
        userId,
        caption,
        imageUrl
      );
      ////Need some work

      return res.status(201).send("Updated Successfully....!");
    } catch (err) {
      console.log(err);
      throw new ApplicationError("Something went wrong inside controller", 500);
    }
  }

  /* Deleting post by it's ID , for that user should be logged in*/
  deletePostById(req, res) {
    try {
      const { postId } = req.params;
      const userId = req.userId; // this userId is attached by JWT Token inside payload
      console.log("postId", postId);
      console.log("userId", userId);

      const deletedPost = this.postModel.deletePostById(postId, userId);
      if (typeof deletedPost !== "object") {
        return res.status(404).send("Post not found ");
      } else {
        return res.status(200).json({
          DeletedPost: deletedPost,
        });
      }
    } catch (err) {
      console.log(err);
      throw new ApplicationError("Something went wrong inside controller", 500);
    }
  }
}
