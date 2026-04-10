import express from "express";
import { handleChat } from "../controllers/chatController.js";

const router = express.Router();

// Define endpoint: POST /api/chat
router.post("/chat", handleChat);
export default router;