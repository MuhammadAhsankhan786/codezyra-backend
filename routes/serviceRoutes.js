import express from "express";
import { body } from "express-validator";
import {
  getServices,
  addService,
  updateService,
  deleteService,
} from "../controllers/serviceController.js";
import protect from "../middleware/protect.js";
import admin from "../middleware/admin.js";
import { validate } from "../utils/validate.js";

const router = express.Router();

router.get("/", getServices);

router.post(
  "/",
  protect,
  admin,
  [
    body("title").notEmpty().withMessage("Title is required"),
    body("description").notEmpty().withMessage("Description is required"),
  ],
  validate,
  addService
);

router.put(
  "/:id",
  protect,
  admin,
  [
    body("title").optional().notEmpty().withMessage("Title cannot be empty"),
    body("description")
      .optional()
      .notEmpty()
      .withMessage("Description cannot be empty"),
  ],
  validate,
  updateService
);

router.delete("/:id", protect, admin, deleteService);

export default router;
