export class ApiError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly isOperational: boolean = true,
  ) {
    super(message);

    Error.captureStackTrace(this, this.constructor);
  }
}