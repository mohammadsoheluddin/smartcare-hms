import { ErrorRequestHandler } from "express";
import config from "../config";
import AppError from "../../errors/AppError";

const HTTP_STATUS = {
  INTERNAL_SERVER_ERROR: 500,
};

const globalErrorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  let statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR;
  let message = "Something went wrong.";

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err instanceof Error) {
    message = err.message;
  }

  res.status(statusCode).json({
    success: false,
    message,
    errorSources: [
      {
        path: "",
        message,
      },
    ],
    stack: config.node_env === "development" ? err.stack : undefined,
  });
};

export default globalErrorHandler;
