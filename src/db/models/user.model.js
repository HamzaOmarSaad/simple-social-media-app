import { DataTypes } from "sequelize";
import { sequelize } from "../db.connection.js";

const userModel = sequelize.define("user", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
    validate: {
      isEmail: true,
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isValidLen(value) {
        if (value.length < 6) {
          throw new Error("Only even values are allowed!");
        }
      },
    },
  },
  role: {
    type: DataTypes.ENUM("admin", "user"),
    defaultValue: "user",
    allowNull: false,
    validate: {
      isIn: ["admin", "user"],
    },
  },
});

export default userModel;
