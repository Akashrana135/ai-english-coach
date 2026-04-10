import express from "express";
import cors from "cors";
import chatRoutes from "./routes/chatRoutes.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", chatRoutes);

// Health Check
app.get("/health", (req, res) => res.status(200).send("OK"));

app.listen(PORT, () => {
  console.log(`🚀 AI Coach Server running on http://localhost:${PORT}`);
});