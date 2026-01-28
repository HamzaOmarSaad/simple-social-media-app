import { DataTypes } from "sequelize";
import { sequelize } from "../db.connection.js";
import userModel from "./user.model.js";
import post from "./posts.model.js";

const commentModel = sequelize.define("comment", {
  content: {
    type: DataTypes.TEXT,
  },
});

export default commentModel;
