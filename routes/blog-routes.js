// # Blog Routes.js

import express from "express";
import {
  homePage,
  createBlog,
  blogDetails,
  createBlogPage,
  downloadFile,
  readPdfFile,
  searchBlogs,
  adminDashboard,
  updateBlog,
  getUpdateBlogById,
  deleteBlog,
} from "../controllers/blog-controllers.js";
import upload from "./../middleware/uploads.js";

import userMiddleware from "../middleware/userMiddleware.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/home", homePage);
router.get("/create", authMiddleware, roleMiddleware("admin"), createBlogPage);
router.post(
  "/create",
  userMiddleware,
  roleMiddleware("admin"), // roleMiddleware should come after authMiddleware
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "fileName", maxCount: 1 },
  ]),
  createBlog
);

router.get("/blog/:fileName", blogDetails);

router.get("/download/:fileName", downloadFile);

router.get("/read-pdf/:fileName", readPdfFile);

router.get("/search", searchBlogs);

router.get(
  "/admin/blogs",
  authMiddleware,
  roleMiddleware("admin"),
  adminDashboard
);

router.get(
  "/blog/update/:id",
  authMiddleware,
  roleMiddleware("admin"),
  getUpdateBlogById
);
router.put(
  "/blog/update/:id",
  authMiddleware,
  roleMiddleware("admin"),
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "fileName", maxCount: 1 },
  ]),
  updateBlog
);
router.delete(
  // Changed the route to be more RESTful
  "/blogs/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteBlog
);

export default router;
