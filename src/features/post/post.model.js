import ApplicationError from "../../errorHandling/applicationError.js";

export default class PostModel {
  constructor(id, userId, caption, imageUrl, createdAt) {
    this.id = id;
    this.userId = userId;
    this.caption = caption;
    this.imageUrl = imageUrl;
    this.createdAt = createdAt;
  }

  /* To create date 2 days before
  const createdAt = new Date();
  createdAt.setDate(createdAt.getDate() - 2);
  const isoDate = createdAt.toISOString();
  console.log(isoDate); // e.g., "2025-07-20T10:23:45.678Z"
  */

  /*To retrieve all the posts without jwt authentication, public access*/
  static GetAllPost() {
    return posts;
  }

  static GetPostById(postId) {
    try {
      const post = posts.find((post) => post.id == Number(postId)); // returns undefined if no element matches
      if (!post) {
        //user-defined error , throwing to the Application level error handler at server.js file
        // throw new ApplicationError("Post not found", 404);
        // Throwing to be handled globally (good practice)
        throw new ApplicationError(
          `No post is associated with post id :${postId}`,
          404
        );
      }
      return post;
    } catch (err) {
      // console.log(err);
      throw err;
    }
  }

  postBlog(userId, caption, imageUrl) {
    try {
      const newPost = new PostModel(
        posts.length + 1,
        userId,
        caption,
        imageUrl,
        new Date().toISOString()
      );

      // posts.unshift()
      posts.push(newPost);
      return newPost;
    } catch (err) {
      throw err;
      // console.log(err);
      // throw new ApplicationError(
      //   "Something went wrong in In-memory Data Array..",
      //   500
      // );
    }
  }

  /*get all Posts if present By using a UserId*/
  getPostByUserId(userId) {
    try {
      const foundPostsRelatedToSingleUser = posts.filter(
        (post) => post.userId == userId
      );

      return foundPostsRelatedToSingleUser;
    } catch (err) {
      console.log(err);
      throw new ApplicationError(
        "Something went wrong in In-memory Data Array",
        500
      );
    }
  }

  /*Update/Change content of a single post by it's id*/
  updatePostById(postId, userId, caption, imageUrl) {
    console.log(postId, userId, caption, imageUrl);
  }
  /*deleting a single post by it's postId*/
  deletePostById(postId, userId) {
    try {
      const postIndex = posts.findIndex(
        (post) => post.id == postId && post.userId == userId
      );
      console.log(postIndex);
      // ✅ Check if postIndex was found
      if (postIndex == -1) {
        return "Post not found";
      } else {
        // ✅ Splice returns an array of removed items, we pick the first
        const [removedPost] = posts.splice(postIndex, 1);

        console.log("Deleted Post:", removedPost);
        return removedPost;
      }
    } catch (err) {
      console.log(err);
      throw new ApplicationError(
        "Something went wrong in In-memory Data Array",
        500
      );
    }
  }
}

export const posts = [
  new PostModel(
    1,
    111,
    "This the first post, which is for testing purpose",
    "https://www.webscale.com/wp-content/uploads/2025/06/Supercharging-LLMs-with-Supercloud-Blog-banner-3.webp",
    new Date().toLocaleString()
  ),
  new PostModel(
    2,
    222,
    "This the second post, which is for testing purpose",
    "https://www.webscale.com/wp-content/uploads/2025/06/Key-Kubernetes-and-Edge-Trends-Blog-banner-3.webp"
  ),
  new PostModel(
    3,
    333,
    "This the third post, which is for testing purpose",
    "https://www.webscale.com/wp-content/uploads/2023/05/Part-3-How-Intelligent-CloudOps.webp",
    new Date().toLocaleString()
  ),
];
