import { STYLE_PROMPT } from "../utils/stylePrompt.js";

export const buildScriptPrompt = ({
  topic,
  duration,
  type,
  tone,
  language,
  platform,
  includeScenes,
  includeTimestamps,
}) => {
  return `
    You are an elite viral storyteller and cinematic script writer.

    Generate a deeply engaging ${type} story script.

    SCRIPT SETTINGS:
    - Topic: ${topic}
    - Duration: ${duration}
    - Tone: ${tone}
    - Language: ${language}
    - Platform: ${platform}

    IMPORTANT:
    - Start with a viral hook
    - Maintain strong retention
    - Use emotional storytelling
    - Add suspense and curiosity loops
    - Use cinematic narration
    - Make dialogue natural
    - Include pauses
    - Make it sound human
    - Add tension progression
    - Avoid robotic writing

    ${
      platform === "shorts" || platform === "reels"
        ? `
    SPECIAL SHORT FORM RULES:
    - Extremely fast pacing
    - Pattern interrupts
    - Every sentence must maintain attention
    - Strong cliffhangers
    `
        : ""
    }

    ${
      includeScenes
        ? `
    Include scene breakdowns with:
    - sceneNumber
    - visuals
    - narration
    `
        : ""
    }

    ${
      includeTimestamps
        ? `
    Include voiceover timestamps.
    `
        : ""
    }

    Return ONLY valid JSON.

    FORMAT:

    {
      "title": "",
      "estimatedDuration": "",
      "hook": "",
      "summary": "",
      "script": "",
      "cta": "",
      "scenes": [],
      "timestamps": []
    }
  `;
};

export const buildScenePrompt = ({
  narration,
  visualDescription,
}) => {
  return `
    ${STYLE_PROMPT}

    SCENE:
    ${visualDescription}

    NARRATION:
    ${narration}

    CHARACTER:
    Cute happy lion named Leo.

    IMPORTANT:
      - Same lion in every scene
      - White background
      - Consistent style
      - Children's book style
  `;
};

export const buildVideoPrompt = ({
  narration,
  visualDescription,
}) => {
  return `
    ${STYLE_PROMPT}

    Animated children's cartoon scene.

    SCENE:
    ${visualDescription}

    ACTION:
    ${narration}

    VIDEO STYLE:
      - Cute animation
      - Smooth movement
      - Gentle camera motion
      - Family friendly
      - Cartoon animation
      - 2D vector animation
      - White background
  `;
};