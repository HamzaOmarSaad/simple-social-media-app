import { Router } from "express";
import {
  CreateCommentsService,
  findOrCreateCommentsService,
  getByPkCommentsService,
  recent3CommentsService,
  searchByWordCommentsService,
  updateCommentsService,
} from "./comments.service.js";

const router = Router();

const routes = {
  createBulk: "/",
  UpdateContentByID: "/:commentId",
  FindOrCreate: "/find-or-create",
  ContainWord: "/search",
  GetRecent: "/newest/:postId",
  GetByPk: "/details/:CommentId",
};
router.post(routes.createBulk, async (req, res) => {
  const { comments } = req.body;
  const data = await CreateCommentsService(comments);
  return res.status(201).json({
    message: "sucess",
    status: 201,
    data,
  });
});
router.post(routes.FindOrCreate, async (req, res) => {
  const { postId, userId, content } = req.body;
  const data = await findOrCreateCommentsService(postId, userId, content);
  return res.status(200).json({
    message: "sucess",
    status: 200,
    data,
  });
});
router.patch(routes.UpdateContentByID, async (req, res) => {
  const { ownerId, content } = req.body;
  const { commentId } = req.params.commentId;
  const data = await updateCommentsService(ownerId, content, commentId);
  return res.status(202).json({
    message: "sucess",
    status: 202,
    data,
  });
});
router.get(routes.ContainWord, async (req, res) => {
  const searchWord = req.query.word;
  const data = await searchByWordCommentsService(searchWord);
  return res.status(200).json({
    message: "sucess",
    status: 200,
    data,
  });
});
router.get(routes.GetRecent, async (req, res) => {
  const { postId } = req.params;
  console.log("🚀 ~ postId:", postId);
  const data = await recent3CommentsService(postId);
  return res.status(200).json({
    message: "sucess",
    status: 200,
    data,
  });
});
router.get(routes.GetByPk, async (req, res) => {
  const { CommentId } = req.params;
  const data = await getByPkCommentsService(CommentId);
  return res.status(200).json({
    message: "sucess",
    status: 200,
    data,
  });
});

export default router;
