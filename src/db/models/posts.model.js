import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db.connection.js";
import userModel from "./user.model.js";

class post extends Model {}

post.init(
  {
    title: {
      type: DataTypes.STRING,
    },
    content: {
      type: DataTypes.TEXT,
    },
  },
  {
    sequelize,
    modelName: "Posts",
    paranoid: true,
  },
);

export default post;
