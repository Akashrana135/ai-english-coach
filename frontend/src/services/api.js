const API_URL = "http://localhost:5000/api";

export const chatService = {
  async sendMessage(text) {
    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      if (!response.ok) throw new Error("Network response was not ok");
      return await response.json();
    } catch (error) {
      console.error("API Error:", error);
      return { reply: "I'm having trouble connecting to my brain right now. Please try again!" };
    }
  },
};