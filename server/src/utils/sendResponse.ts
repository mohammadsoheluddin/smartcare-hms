import { Response } from "express";

type TMeta = {
  page?: number;
  limit?: number;
  total?: number;
};

type TResponse<T> = {
  statusCode: number;
  success: boolean;
  message: string;
  data?: T;
  meta?: TMeta;
};

const sendResponse = <T>(res: Response, data: TResponse<T>) => {
  const responsePayload = {
    success: data.success,
    message: data.message,
    meta: data.meta,
    data: data.data,
  };

  res.status(data.statusCode).json(responsePayload);
};

export default sendResponse;
