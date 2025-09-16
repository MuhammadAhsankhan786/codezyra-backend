import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import OpenAI from "openai";
import { WebSocketServer } from "ws";
import userRoutes from "./routes/userRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import portfolioRoutes from "./routes/portfolioRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();
const app = express();

app.use(express.json());

connectDB();

app.get("/api", (req, res) => {
  res.send("API is working bro");
});

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use("/api/users", userRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/portfolio", portfolioRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/contact", contactRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5002;
const server = app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  console.log("Client connected via WebSocket");

  ws.on("message", async (message) => {
    try {
      const { text, history } = JSON.parse(message);

      const messages = [
        { role: "system", content: "You are a helpful support assistant." },
        ...(history || []),
        { role: "user", content: text },
      ];

      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages,
      });

      ws.send(JSON.stringify({ text: completion.choices[0].message.content }));
    } catch (err) {
      console.error(err);
      ws.send(JSON.stringify({ text: "Error: Could not get response." }));
    }
  });

  ws.on("close", () => console.log("Client disconnected"));
});
