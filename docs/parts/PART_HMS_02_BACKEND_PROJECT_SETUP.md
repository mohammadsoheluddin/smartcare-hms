# Part-HMS-02 — Backend Project Setup

## 1. Objective

The objective of this part is to initialize the backend foundation for SmartCare HMS.

This part sets up:

1. Node.js project
2. Express server
3. TypeScript configuration
4. Environment config
5. Health check API
6. Global error handler
7. Not found middleware
8. Documentation foundation

## 2. Why This Part Is Needed

Before adding database, authentication, patient, doctor, appointment, or billing modules, the project needs a clean and stable backend foundation.

This foundation ensures:

1. Consistent folder structure
2. Reusable response format
3. Centralized error handling
4. Environment-based configuration
5. API route versioning
6. Easy future module integration

## 3. Files Added

### Root

- `README.md`
- `docs/00_PROJECT_OVERVIEW.md`
- `docs/08_CHANGELOG.md`
- `docs/parts/PART_HMS_01_MASTER_BLUEPRINT.md`
- `docs/parts/PART_HMS_02_BACKEND_PROJECT_SETUP.md`

### Server

- `server/.env`
- `server/package.json`
- `server/tsconfig.json`
- `server/src/server.ts`
- `server/src/app.ts`
- `server/src/app/config/index.ts`
- `server/src/app/middlewares/globalErrorHandler.ts`
- `server/src/app/middlewares/notFound.ts`
- `server/src/errors/AppError.ts`
- `server/src/utils/catchAsync.ts`
- `server/src/utils/sendResponse.ts`
- `server/src/routes/index.ts`
- `server/src/modules/health/health.controller.ts`
- `server/src/modules/health/health.routes.ts`

## 4. Key Features Implemented

### Express App

The Express app is configured with:

- CORS
- JSON body parser
- URL encoded parser
- Root route
- API v1 route prefix
- Not found middleware
- Global error handler

### Health API

Endpoint:

```http
GET /api/v1/health
```
