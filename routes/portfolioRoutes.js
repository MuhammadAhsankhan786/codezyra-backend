import express from "express";
import {
  getPortfolio,
  addProject,
  deleteProject,
} from "../controllers/portfolioController.js";
import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getPortfolio);

router.post("/", protect, admin, addProject);

router.delete("/:id", protect, admin, deleteProject);

export default router;
