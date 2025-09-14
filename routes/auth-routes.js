import express from "express";
import {
  register,
  registerUser,
  login,
  loginUser,
  logoutUser,
} from "../controllers/auth-controllers.js";
import upload from "./../middleware/uploads.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.get("/register", register);
router.post("/register", upload.single("imageProfile"), registerUser);
router.get("/login", login);
router.post("/login", loginUser);
router.post("/logout", authMiddleware, logoutUser);

export default router;
