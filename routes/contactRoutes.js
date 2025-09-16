import express from "express";
import { body } from "express-validator";
import { addContact, getContacts } from "../controllers/contactController.js";
import { protect, admin } from "../middleware/auth.js";
import { validate } from "../utils/validate.js";

const router = express.Router();

router.post(
  "/",
  [
    body("firstName").notEmpty().withMessage("First name is required"),
    body("lastName").notEmpty().withMessage("Last name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("phone").notEmpty().withMessage("Phone number is required"),
    body("budget").notEmpty().withMessage("Budget is required"),
    body("services").notEmpty().withMessage("Service selection is required"),
    body("message")
      .isLength({ min: 10 })
      .withMessage("Message must be at least 10 characters"),
  ],
  validate,
  addContact
);

router.get("/", protect, admin, getContacts);

export default router;
