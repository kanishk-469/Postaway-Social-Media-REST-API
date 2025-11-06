/* This file handles all the data related to comments and also the data business logic */

import ApplicationError from "../../errorHandling/applicationError.js";

export default class CommentModel {
  constructor(id, postId, userId, content) {
    this.id = id;
    this.postId = postId;
    this.userId = userId;
    this.content = content;
  }

  /* creating a new comment on a post, use postId and userId, and content*/
  createNewComment(postId, userId, content) {
    try {
      const newComment = new CommentModel(
        comments.length + 1,
        Number(postId),
        Number(userId),
        content
      );

      comments.push(newComment);
      return newComment;
    } catch (err) {
      console.log(err);
      // throw err;
      throw new ApplicationError(
        "Something went wrong in In-memory data array",
        500
      );
    }
  }

  /*Retriving all comments based on postId, on a single post*/
  getCommentsByPostId(postId) {
    try {
      ///retrieve all comments related to postId
      return comments.filter((comment) => comment.postId == postId);
    } catch (err) {
      console.log(err);
      throw new ApplicationError(
        "Something went wrong in In-memory data array",
        500
      );
    }
  }

  /*Update comment by using commentId, postId and also userId and new comment content*/
  updateCommentById(commentId, userId, content) {
    try {
      ///Retrieve comments related to postId
      const foundCommentIndex = comments.findIndex(
        (comment) => comment.id == commentId && comment.userId == userId
      );
      if (foundCommentIndex == -1) {
        return "Comment not found..!";
      }
      const updatedComment = new CommentModel(
        Number(commentId),
        comments[foundCommentIndex].postId,
        Number(userId),
        content
      );
      //   console.log("updated comment: " + updatedComment);

      comments.splice(foundCommentIndex, 1, updatedComment);

      //   console.log("All comments: " + comments);

      return updatedComment;
    } catch (err) {
      console.log(err);
      throw new ApplicationError(
        "Something went wrong in In-memory data array",
        500
      );
    }
  }

  /*deleting comment on a specific post, use commentId and userId, commentId*/
  deleteCommentById(commentId, userId) {
    try {
      const commentIndex = comments.findIndex(
        (comment) => comment.id == commentId && comment.userId == userId
      );

      if (commentIndex == -1) {
        return "Comment Not present associated with Comment Id..!";
      }
      const deletedComment = comments.splice(commentIndex, 1);

      //   console.log(deletedComment);

      return deletedComment;
    } catch (err) {
      console.log(err);
      throw new ApplicationError(
        "Something went wrong in In-memory data array",
        500
      );
    }
  }
}

////default comments
const comments = [
  new CommentModel(
    1,
    2,
    2,
    "What a great post that you have posted, i was looking for this post only, Thanks buddy;-)"
  ),
  new CommentModel(2, 2, 3, "I like the way you have describe, Thanks man;-)"),
];
