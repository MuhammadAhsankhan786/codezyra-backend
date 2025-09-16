import express from "express";
import {
  getBlogs,
  addBlog,
  deleteBlog,
} from "../controllers/blogController.js";
import protect from "../middleware/protect.js";
import admin from "../middleware/admin.js";

const router = express.Router();
router.get("/", getBlogs);
router.post("/", protect, addBlog);
router.delete("/:id", protect, admin, deleteBlog);

export default router;
