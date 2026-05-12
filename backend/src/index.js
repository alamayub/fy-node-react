import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import morgan from "morgan";

import scriptRoutes from "./routes/script.route.js";

import { errorHandler } from "./middleware/error.middleware.js";

dotenv.config();

const app = express();

app.use(helmet());

app.use(cors());

app.use(express.json({
  limit: "10mb",
}));

app.use(morgan("dev"));

app.get("/", (_, res) => {
  res.json({
    success: true,
    message: "AI Story Generator API Running",
  });
});

app.use("/api", scriptRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 6000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});