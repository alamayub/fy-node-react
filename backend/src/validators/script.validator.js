import { z } from "zod";

export const scriptSchema = z.object({
  topic: z.string().min(3),

  duration: z.enum([
    "1-2 min",
    "3-5 min",
    "5-10 min",
    "10-15 min",
  ]),

  type: z.enum([
    "horror",
    "comedy",
    "education",
    "history",
    "crime",
    "mystery",
    "mythology",
    "philosophy",
    "motivation",
    "sci-fi",
    "spiritual",
  ]),

  tone: z.enum([
    "cinematic",
    "dramatic",
    "emotional",
    "dark",
    "funny",
    "mysterious",
    "suspenseful",
  ]),

  language: z.string().default("English"),

  platform: z.enum([
    "youtube",
    "shorts",
    "reels",
    "podcast",
  ]),

  includeScenes: z.boolean().default(true),

  includeTimestamps: z.boolean().default(true),
});