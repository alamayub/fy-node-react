/*import fs from "fs-extra";
import path from "path";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

import { ai } from "../config/gemini.js";

export const generateSceneVideo = async ({
  prompt,
  sceneNumber,
}) => {
  let operation =
    await ai.models.generateVideos({
      model: "veo-2",
      prompt,
      config: {
        durationSeconds: 5,
        aspectRatio: "16:9",
      },
    });

  while (!operation.done) {
    await new Promise((resolve) =>
      setTimeout(resolve, 10000)
    );

    operation =
      await ai.operations.getVideosOperation({
        operation,
      });
  }

  const generatedVideo =
    operation.response.generatedVideos[0];

  const videoUrl =
    generatedVideo.video.uri;

  const response = await axios({
    url: `${videoUrl}&key=${process.env.GEMINI_API_KEY}`,
    responseType: "stream",
  });

  const uploadDir = path.join(
    process.cwd(),
    "src/uploads"
  );

  await fs.ensureDir(uploadDir);

  const filePath = path.join(
    uploadDir,
    `scene-${sceneNumber}.mp4`
  );

  const writer =
    fs.createWriteStream(filePath);

  response.data.pipe(writer);

  return new Promise((resolve, reject) => {
    writer.on("finish", () => {
      resolve(`/uploads/scene-${sceneNumber}.mp4`);
    });

    writer.on("error", reject);
  });
};*/

import ffmpeg from "fluent-ffmpeg";
import ffmpegPath from "ffmpeg-static";

import path from "path";

ffmpeg.setFfmpegPath(ffmpegPath);

export const generateSceneVideo = ({ sceneNumber }) => {

  return new Promise((resolve, reject) => {

    const imagePath = path.join(
      process.cwd(),
      "src/uploads",
      `scene-${sceneNumber}.png`
    );

    const outputPath = path.join(
      process.cwd(),
      "src/uploads",
      `scene-${sceneNumber}.mp4`
    );

    ffmpeg(imagePath)

      .loop(5)

      .videoFilters([
        "scale=1280:720",
        "zoompan=z='min(zoom+0.0015,1.5)':d=125",
        "fps=25",
      ])

      .outputOptions([
        "-pix_fmt yuv420p",
      ])

      .save(outputPath)

      .on("end", () => {

        resolve(
          `/uploads/scene-${sceneNumber}.mp4`
        );

      })

      .on("error", reject);
  });
};