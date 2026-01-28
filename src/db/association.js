import userModel from "./models/user.model.js";
import post from "./models/posts.model.js";
import commentModel from "./models/comments.model.js";

userModel.hasMany(post, { foreignKey: "userId", onDelete: "CASCADE" });
post.belongsTo(userModel, { foreignKey: "userId" });

post.hasMany(commentModel, { foreignKey: "postId", onDelete: "CASCADE" });
commentModel.belongsTo(post, { foreignKey: "postId" });

userModel.hasMany(commentModel, { foreignKey: "userId", onDelete: "CASCADE" });
commentModel.belongsTo(userModel, { foreignKey: "userId" });
