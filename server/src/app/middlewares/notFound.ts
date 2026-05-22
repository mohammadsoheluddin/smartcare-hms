import { RequestHandler } from "express";

const HTTP_STATUS = {
  NOT_FOUND: 404,
};

const notFound: RequestHandler = (req, res) => {
  res.status(HTTP_STATUS.NOT_FOUND).json({
    success: false,
    message: "API endpoint not found.",
    path: req.originalUrl,
  });
};

export default notFound;
