import { Router } from "express";
import {
  getByEmailService,
  getByPkService,
  signupservice,
  updateService,
} from "./user.service.js";

const router = Router();
const routes = {
  signup: "/signup",
  updatebyID: "/:id",
  getByEmail: "/by-email",
  getByPk: "/:id",
};

router.post(routes.signup, async (req, res) => {
  const { email, name, password, role } = req.body;
  const user = await signupservice(email, name, password, role);
  return res.status(201).json({
    message: "sucess ",
    status: 201,
    data: user,
  });
});
router.put(routes.updatebyID, async (req, res) => {
  const { email, name, password, role } = req.body;
  const id = req.params.id;
  const user = await updateService(id, email, name, password, role);
  return res.status(201).json({
    message: "user created or updated  ",
    status: 201,
  });
});
router.get(routes.getByEmail, async (req, res) => {
  const email = req.query.email;
  const user = await getByEmailService(email);
  return res.status(200).json({
    message: "user found  ",
    status: 201,
    data: user,
  });
});
router.get(routes.getByPk, async (req, res) => {
  const id = req.params.id;
  const user = await getByPkService(id);
  return res.status(200).json({
    message: "user found ",
    status: 201,
    data: user,
  });
});

export default router;
