import { NextFunction, Request, Response } from "express";
import { ApiError } from "../shared/errors/ApiError";

export const notFoundMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  next(new ApiError(404, `Route ${req.originalUrl} not found`));
};