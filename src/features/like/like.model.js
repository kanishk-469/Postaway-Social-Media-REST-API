/*All the likes related data and business logic should be present in this file*/

import ApplicationError from "../../errorHandling/applicationError.js";

export default class LikeModel {
  constructor(id, userId, postId) {
    this.id = id;
    this.userId = userId;
    this.postId = postId;
  }

  /* Add a new like to a specific post */
  addLike(postId, userId) {
    try {
      const newLike = new LikeModel(likes.length + 1, userId, Number(postId));

      likes.push(newLike);

      //   console.log(likes);
      return newLike;
    } catch (err) {
      console.log(err);
      throw new ApplicationError(
        "Something went wrong in In-memory data array..!",
        500
      );
    }
  }

  /*Remove like by likeId and userId */
  removeLike(postId, userId) {
    try {
      const index = likes.findIndex(
        (like) => like.postId == postId && like.userId == userId
      );

      if (index !== -1) {
        const removed = likes.splice(index, 1)[0]; // return removed like
        return removed;
      }

      return null;
    } catch (err) {
      console.error(err);
      throw new ApplicationError("Error removing like", 500);
    }
  }

  /* Check if like exists */
  findLike(postId, userId) {
    /*
    The first element in the array that satisfies the condition
      Or undefined if no match is found
    */
    return likes.find((like) => like.postId == postId && like.userId == userId);
  }

  /* Get all likes for a post */
  getAllLikesByPostId(postId) {
    return likes.filter((like) => like.postId == Number(postId));
  }
}

export const likes = [new LikeModel(1, 4, 2), new LikeModel(2, 4, 1)];
