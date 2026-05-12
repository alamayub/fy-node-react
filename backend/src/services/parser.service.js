import { cleanJson } from "../utils/cleanJson.js";

export const parseAIResponse = (text) => {
  try {
    const cleaned = cleanJson(text);

    return JSON.parse(cleaned);
  } catch (error) {
    return {
      raw: text,
      parsingFailed: true,
    };
  }
};