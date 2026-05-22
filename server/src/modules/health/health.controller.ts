import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";

const HTTP_STATUS = {
  OK: 200,
};

const getHealth = catchAsync(async (_req, res) => {
  sendResponse(res, {
    statusCode: HTTP_STATUS.OK,
    success: true,
    message: "SmartCare HMS API is running.",
    data: {
      service: "smartcare-hms-server",
      status: "healthy",
      timestamp: new Date().toISOString(),
    },
  });
});

export const HealthController = {
  getHealth,
};
