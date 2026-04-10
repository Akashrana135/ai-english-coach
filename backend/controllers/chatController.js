import * as aiService from "../services/aiService.js";

export const handleChat = async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }
  console.log("data is coming from frontend");
  try {
    const reply = await aiService.generateCoachResponse(message);
    res.status(200).json({ reply });
  } catch (error) {
    console.error("Controller Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};