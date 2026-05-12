import fs from "fs-extra";
import path from "path";

import ffmpeg from "fluent-ffmpeg";
import ffmpegPath from "ffmpeg-static";

ffmpeg.setFfmpegPath(ffmpegPath);

export const mergeSceneVideos = async ({ totalScenes }) => {

  const uploadsDir = path.join(
    process.cwd(),
    "src/uploads"
  );

  const concatFile = path.join(
    uploadsDir,
    "concat.txt"
  );

  let concatContent = "";

  for (let i = 1; i <= totalScenes; i++) {

    concatContent += `file '${path.join(
      uploadsDir,
      `scene-${i}.mp4`
    )}'\n`;
  }

  await fs.writeFile(
    concatFile,
    concatContent
  );

  const mergedVideoPath = path.join(
    uploadsDir,
    "merged-scenes.mp4"
  );

  return new Promise((resolve, reject) => {

    ffmpeg()

      .input(concatFile)

      .inputOptions([
        "-f concat",
        "-safe 0",
      ])

      .outputOptions([
        "-c copy",
      ])

      .save(mergedVideoPath)

      .on("end", () => {

        console.log(
          "Scenes merged"
        );

        resolve(mergedVideoPath);

      })

      .on("error", reject);
  });
};

export const createFinalVideo = async ({ mergedVideoPath }) => {

  const uploadsDir = path.join(
    process.cwd(),
    "src/uploads"
  );

  const narrationPath = path.join(
    uploadsDir,
    "narration.mp3"
  );

  const musicPath = path.join(
    uploadsDir,
    "music.mp3"
  );

  const subtitlesPath = path.join(
    uploadsDir,
    "subtitles.srt"
  );

  const finalVideoPath = path.join(
    uploadsDir,
    "final-video.mp4"
  );

  return new Promise((resolve, reject) => {

    ffmpeg()

      .input(mergedVideoPath)

      .input(narrationPath)

      .input(musicPath)

      .complexFilter([

        // Lower music volume
        {
          filter: "volume",
          options: "0.15",
          inputs: "2:a",
          outputs: "music_low",
        },

        // Mix narration + music
        {
          filter: "amix",
          options: {
            inputs: 2,
            duration: "longest",
          },
          inputs: [
            "1:a",
            "music_low",
          ],
          outputs: "final_audio",
        },

      ])

      .videoCodec("libx264")

      .audioCodec("aac")

      .outputOptions([
        "-map 0:v",
        "-map [final_audio]",
        "-shortest",
      ])

      .videoFilters([
        `subtitles=${subtitlesPath}`,
      ])

      .save(finalVideoPath)

      .on("end", () => {

        console.log(
          "Final video created"
        );

        resolve(
          "/uploads/final-video.mp4"
        );

      })

      .on("error", reject);
  });
};