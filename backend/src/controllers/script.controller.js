import { buildScriptPrompt, buildScenePrompt, buildVideoPrompt } from "../prompts/script.prompt.js";
import { generateWithGemini } from "../services/gemini.service.js";
import { parseAIResponse } from "../services/parser.service.js";
import { generateSceneImage } from "../services/image.service.js";
import { generateSceneVideo } from "../services/video.service.js";
import { createFinalVideo, mergeSceneVideos } from "../services/mergeVideo.service.js";

export const generateScript = async (req, res, next) => {
  try {
    const payload = req.validatedData;

    const prompt = buildScriptPrompt(payload);

    const aiResponse = await generateWithGemini(prompt);

    const parsed = parseAIResponse(aiResponse);

    const completedScenes = [];

    for (const scene of parsed.scenes) {

      const imagePrompt =
        buildScenePrompt(scene);

      const videoPrompt =
        buildVideoPrompt(scene);

      console.log(
        `Generating image for scene ${scene.sceneNumber}`
      );

      const imageUrl =
        await generateSceneImage({
          prompt: imagePrompt,
          sceneNumber: scene.sceneNumber,
        });

      console.log(
        `Generating video for scene ${scene.sceneNumber}`
      );

      const videoUrl =
        await generateSceneVideo({
          prompt: videoPrompt,
          sceneNumber: scene.sceneNumber,
        });

      completedScenes.push({
        ...scene,
        imageUrl,
        videoUrl,
      });
    }

    const mergedVideoPath = await mergeSceneVideos({ totalScenes: completedScenes.length });

    const finalVideo = await createFinalVideo({ mergedVideoPath });

    return res.json({
      success: true,
      data: parsed,
      scenes: completedScenes,
      finalVideo,
    });
  } catch (error) {
    next(error);
  }
};