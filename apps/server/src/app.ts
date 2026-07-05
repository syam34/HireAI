import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";

import { errorMiddleware } from "./middleware/error.middleware";
import { notFoundMiddleware } from "./middleware/notFound.middleware";
import { ApiResponse } from "./shared/utils/ApiResponse";

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.get("/api/v1/health", (_req, res) => {
  res
    .status(200)
    .json(new ApiResponse("HireAI API is running", null));
});

app.use(notFoundMiddleware);

app.use(errorMiddleware);

export default app;