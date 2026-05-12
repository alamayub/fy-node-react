import { ai } from "../config/gemini.js";

export const generateWithGemini = async (prompt) => {

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    // config: {
    //   temperature: 1,
    //   topP: 0.95,
    //   maxOutputTokens: 8192,
    // },
  });

  return response.text;
};