// backend/controllers/contactController.js
import Contact from "../models/Contact.js";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// ✅ SendGrid Transporter
const transporter = nodemailer.createTransport({
  host: "smtp.sendgrid.net",
  port: 587,
  auth: {
    user: "apikey", // fixed string
    pass: process.env.SENDGRID_API_KEY,
  },
});

// ✅ Add Contact
export const addContact = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      website,
      budget,
      message,
      services,
    } = req.body;

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !budget ||
      !message ||
      !services
    ) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    // ✅ Save contact in DB
    const contact = await Contact.create({
      firstName,
      lastName,
      email,
      phone,
      website,
      budget,
      message,
      services,
    });

    // ✅ Send Email
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER, // verified SendGrid sender
        to: email,
        subject: "Thank you for contacting us",
        text: `Hello ${firstName},\n\nWe received your message:\n"${message}"\n\nWe will contact you soon.\n\nBest Regards,\nYour Company`,
      });
      console.log("Email sent to:", email);
    } catch (emailError) {
      console.error("SendGrid Email failed:", emailError.message);
    }

    res.status(201).json({
      success: true,
      message: "Contact saved. Email notification processed.",
      contact,
    });
  } catch (error) {
    console.error("Server Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while processing contact",
      error: error.message,
    });
  }
};

// ✅ Get All Contacts (Admin)
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: contacts.length,
      contacts,
    });
  } catch (error) {
    console.error("Server Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while fetching contacts",
      error: error.message,
    });
  }
};
