import express from "express";

import { generateScript } from "../controllers/script.controller.js";

import { validate } from "../middleware/validate.middleware.js";

import { scriptSchema } from "../validators/script.validator.js";

const router = express.Router();

router.post("/generate-script", validate(scriptSchema), generateScript);

export default router;