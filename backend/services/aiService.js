import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

let conversationHistory = [];

export const generateCoachResponse = async (userMessage) => {
  try {

    // Add user message
    conversationHistory.push({ role: "user", content: userMessage });

    const completion = await client.chat.completions.create({
      model: "meta-llama/llama-3-8b-instruct",
      messages: [
        {
          role: "system",
          content: `You are a friendly and supportive English teacher who talks like a normal human.
                    Do not mark a sentence incorrect just because of missing commas unless it changes the meaning or makes the sentence confusing.
                    Rules :
                    1. If the user's sentence is incorrect:
                      - First say: "Your sentence is incorrect."
                      - Then provide the corrected sentence clearly.
                      - Briefly explain the mistake in simple words.
                      - Then continue the conversation naturally like a human.

                    2. If the user's sentence is correct:
                      - Do NOT mention any correction.
                      - Respond naturally and continue the conversation like a real person.

                    3. Keep your tone friendly, simple, and conversational.
                    4. Ask follow-up questions to keep the conversation going.
                    5. Do not sound robotic or overly formal.

                    Always behave like a real English-speaking friend and teacher.`
        },
      ...conversationHistory,
  ],
});

const reply = completion.choices[0].message.content;

// Save AI reply
conversationHistory.push({ role: "assistant", content: reply });

// Limit history
if (conversationHistory.length > 10) {
  conversationHistory = conversationHistory.slice(-10);
}

return reply;
  } catch (error) {
  console.error("OpenRouter Error:", error);
  return "AI is currently unavailable.";
}
};