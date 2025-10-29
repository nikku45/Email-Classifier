// pages/api/test-gemini.js

import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function handler(req, res) {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    // Use the latest available model
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = "Hey Gemini! Tell me a fun fact about space.";

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    res.status(200).json({ reply: text });
  } catch (error) {
    console.error("Gemini error:", error);
    res.status(500).json({ error: error.message });
  }
}
