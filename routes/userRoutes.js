import express from "express";
import { body } from "express-validator";
import {
  registerUser,
  loginUser,
  getProfile,
  logoutUser,
} from "../controllers/userController.js";
import { validate } from "../utils/validate.js";

import protect from "../middleware/protect.js";

import { ERROR_MESSAGES } from "../utils/errors.js";

const router = express.Router();

body("name").notEmpty().withMessage(ERROR_MESSAGES.NAME_REQUIRED),
  router.post(
    "/register",
    [
      body("name").notEmpty().withMessage("Name is required"),
      body("email").isEmail().withMessage("Valid email is required"),
      body("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 chars long"),
    ],
    validate,
    registerUser
  );

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validate,
  loginUser
);

router.get("/profile", protect, getProfile);
router.post("/logout", protect, logoutUser);

export default router;
