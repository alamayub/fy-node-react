// import axios from "axios";
// import fs from "fs-extra";
// import path from "path";

// import { ai } from "../config/gemini.js";

/*export const generateSceneImage = async ({
  prompt,
  sceneNumber,
}) => {
  const response =
    await ai.models.generateContent({
      // model:
      //   "gemini-2.0-flash-preview-image-generation",
      // contents: prompt,
      model: "gemini-2.0-flash-exp",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
      config: {
        responseModalities: ["TEXT", "IMAGE"],
      },
    });

  const parts =
    response.candidates[0].content.parts;

  for (const part of parts) {
    if (part.inlineData) {
      const buffer = Buffer.from(
        part.inlineData.data,
        "base64"
      );

      const uploadDir = path.join(
        process.cwd(),
        "src/uploads"
      );

      await fs.ensureDir(uploadDir);

      const filePath = path.join(
        uploadDir,
        `scene-${sceneNumber}.png`
      );

      await fs.writeFile(filePath, buffer);

      return `/uploads/scene-${sceneNumber}.png`;
    }
  }

  return null;
};*/

/*export const generateSceneImage = async ({
  prompt,
  sceneNumber,
}) => {
  try {

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${process.env.GEMINI_API_KEY}`,
      {
        instances: [
          {
            prompt,
          },
        ],

        parameters: {
          sampleCount: 1,
        },
      }
    );

    const predictions = response.data.predictions;

    if (!predictions?.length) {
      throw new Error(
        "No image generated"
      );
    }

    const base64 = predictions[0].bytesBase64Encoded;

    const buffer = Buffer.from(base64, "base64");

    const uploadDir = path.join(
      process.cwd(),
      "src/uploads"
    );

    await fs.ensureDir(uploadDir);

    const filePath = path.join(
      uploadDir,
      `scene-${sceneNumber}.png`
    );

    await fs.writeFile(filePath, buffer);

    return `/uploads/scene-${sceneNumber}.png`;

  } catch (error) {

    console.error("IMAGE GENERATION ERROR:");

    console.error(
      error?.response?.data || error
    );

    throw error;
  }
};*/

import axios from "axios";
import fs from "fs-extra";
import path from "path";

export const generateSceneImage = async ({
  prompt,
  sceneNumber,
}) => {

  try {

    const encodedPrompt = encodeURIComponent(prompt);

    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}`;

    const response = await axios({
      url: imageUrl,
      method: "GET",
      responseType: "arraybuffer",
    });

    const uploadDir = path.join(
      process.cwd(),
      "src/uploads"
    );

    await fs.ensureDir(uploadDir);

    const filePath = path.join(
      uploadDir,
      `scene-${sceneNumber}.png`
    );

    await fs.writeFile(
      filePath,
      response.data
    );

    return `/uploads/scene-${sceneNumber}.png`;

  } catch (error) {

    console.error(error);

    throw error;
  }
};