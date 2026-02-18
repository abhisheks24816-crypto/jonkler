import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyCwVJheviqkxUft0MD1tTsDVxbzNJAD_sM");

export async function getMedicalResponse(userMessage) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `
You are a medical assistant chatbot.
Give safe, general health advice only.
Do NOT provide diagnosis or dangerous instructions.
User question: ${userMessage}
`;

  const result = await model.generateContent(prompt);
  return result.response.text();
}
