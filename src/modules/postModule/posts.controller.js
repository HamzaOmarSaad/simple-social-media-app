import { Router } from "express";
import {
  createPostService,
  getAllPostService,
  getPostCountService,
} from "./posts.service.js";
const router = Router();

const routes = {
  create: "/",
  delete: "/:postId",
  getAllPosts: "/details",
  getCommentCount: "/comment-count",
};

router.post(routes.create, async (req, res) => {
  const { title, content, userId } = req.body;

  const data = await createPostService(title, content, userId);
  return res.status(201).json({
    message: "Post created sucessfully ",
    status: 201,
    data,
  });
});
router.delete(routes.delete, async (req, res) => {
  const { postId } = req.query.postId;
  const { delUserid } = req.body;
  await createPostService(delUserid, postId);
  return res.status(200).json({
    message: "Post deleted sucessfully ",
    status: 200,
  });
});
router.get(routes.getAllPosts, async (req, res) => {
  const data = await getAllPostService();
  return res.status(200).json({
    message: "sucess ",
    status: 200,
    data,
  });
});
router.get(routes.getCommentCount, async (req, res) => {
  const data = await getPostCountService();
  return res.status(200).json({
    message: "sucess ",
    status: 200,
    data,
  });
});

export default router;
