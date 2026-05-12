import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

export const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// export const generateWithGemini = async (prompt) => {
//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-2.5-flash",

//       contents: prompt,
//     });

//     return response.text;
//   } catch (error) {
//     console.error(
//       "Gemini Error:",
//       error?.message || error
//     );

//     throw error;
//   }
// };