import { Op, where } from "sequelize";
import commentModel from "../../db/models/comments.model.js";
import userModel from "../../db/models/user.model.js";
import post from "../../db/models/posts.model.js";

export const CreateCommentsService = async (comments) => {
  const users = await commentModel.bulkCreate(comments);
  return users;
};

export const updateCommentsService = async (ownerId, Newcontent, commentId) => {
  const comment = await commentModel.findByPk(commentId);
  if (comment == null) {
    throw new Error("comment not found ", {
      cause: {
        status: 404,
      },
    });
  }
  if (comment.userId != ownerId) {
    throw new Error("unauthorized", {
      cause: {
        status: 401,
      },
    });
  } else {
    await comment.update({ content: Newcontent });
  }
};
export const findOrCreateCommentsService = async (postId, userId, content) => {
  const [comment, created] = await commentModel.findOrCreate({
    where: {
      postId,
      userId,
      content,
    },
    defaults: {
      postId,
      userId,
      content,
    },
  });

  return { comment, created };
};
export const searchByWordCommentsService = async (word) => {
  const { count, rows } = await commentModel.findAndCountAll({
    where: {
      content: {
        [Op.like]: `%${word}%`,
      },
    },
  });
  console.log("🚀 ~ searchByWordCommentsService ~ rows:", rows);
  if (count == 0) {
    throw new Error("no comment found ", {
      cause: {
        status: 404,
      },
    });
  }
  return { count, comments: rows };
};
export const recent3CommentsService = async (postId) => {
  const result = await commentModel.findAll({
    where: { postId },
    order: [["createdAt", "DESC"]],
    limit: 3,
    attributes: ["id", "content", "createdAt"],
  });
  return result;
};
export const getByPkCommentsService = async (id) => {
  const result = await commentModel.findByPk(id, {
    attributes: ["id", "content"],
    include: [
      { model: userModel, attributes: ["id", "email", "name"] },
      { model: post, attributes: ["id", "title", "content"] },
    ],
  });
  if (!result) {
    throw new Error("Comment not found", {
      cause: {
        status: 404,
        message: "comment not found ",
      },
    });
  }
  return result;
};
