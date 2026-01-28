import commentModel from "../../db/models/comments.model.js";
import post from "../../db/models/posts.model.js";
import userModel from "../../db/models/user.model.js";

export const createPostService = async (title, content, userId) => {
  const newPost = new post({ title, content, userId });
  newPost.save();
  return newPost;
};
export const deletePostService = async (delUserId, Id) => {
  const isPost = await post.findByPk(Id);
  if (isPost == Null) {
    throw new Error("post not found", {
      cause: {
        status: "404",
      },
    });
  } else {
    if (isPost.userId == delUserId) {
      post.destroy({ where: { id: Id } });
    } else {
      throw new Error("unauthorized delete", {
        cause: {
          status: "401",
        },
      });
    }
  }
};
export const getAllPostService = async () => {
  const data = await post.findAll({
    attributes: ["id", "title"],
    include: [
      {
        model: userModel,
        attributes: ["id", "name"],
      },
      {
        model: commentModel,
        attributes: ["id", "content"],
      },
    ],
  });
  return data;
};
export const getPostCountService = async () => {
  const posts = await post.findAll({
    attributes: [
      "id",
      "title",
      [Sequelize.fn("COUNT", Sequelize.col("Comments.id")), "commentCount"],
    ],
    include: [
      {
        model: Comment,
        attributes: [],
      },
    ],
    group: ["Post.id"],
  });
  return posts;
};
