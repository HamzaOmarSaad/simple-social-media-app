import express from "express";
import { syncDB } from "./db/db.connection.js";
import "../src/db/models/comments.model.js";
import "../src/db/models/posts.model.js";
import "../src/db/models/comments.model.js";
import "./db/association.js";
import UserRouter from "./modules/userModule/user.controller.js";
import PostRouter from "./modules/postModule/posts.controller.js";
import CommentRouter from "./modules/commentsModule/comments.controller.js";
const Bootstrap = async () => {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  await syncDB();

  app.use("/user", UserRouter);
  app.use("/posts", PostRouter);
  app.use("/comments", CommentRouter);

  // app.all("{/*}", (req, res) => {});

  app.use((err, req, res, next) => {
    if (err) {
      res.status(err.cause?.status || 400).json({
        message: err.message,
      });
    }
  });

  app.listen(PORT, (err) => {
    console.log("server running");
  });
};
export default Bootstrap;
