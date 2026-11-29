import { type INestApplication, VersioningType } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import type { NestExpressApplication } from "@nestjs/platform-express";
import helmet from "helmet";
import { Logger } from "nestjs-pino";
import { GlobalHttpExceptionFilter } from "./common/filters/http-exception.filter";
import { requestIdMiddleware } from "./common/middleware/request-id.middleware";
import { createGlobalValidationPipe } from "./common/pipes/validation.pipe";
import type { AppConfig } from "./config/app.config";
import { setupSwagger } from "./config/swagger";

export function configureApp(app: INestApplication): AppConfig {
  const configService = app.get(ConfigService);
  const config = configService.getOrThrow<AppConfig>("app");

  app.useLogger(app.get(Logger));
  app.use(requestIdMiddleware);
  app.use(helmet());

  const expressApp = app as NestExpressApplication;
  if (typeof expressApp.useBodyParser === "function") {
    expressApp.useBodyParser("json", { limit: config.bodyLimit });
    expressApp.useBodyParser("urlencoded", { extended: true, limit: config.bodyLimit });
  }

  app.enableCors({
    origin: (
      origin: string | undefined,
      callback: (err: Error | null, allow?: boolean) => void,
    ) => {
      if (!origin) {
        callback(null, true);
        return;
      }
      if (config.corsOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Request-Id"],
    exposedHeaders: ["X-Request-Id"],
  });

  app.setGlobalPrefix(config.apiPrefix);
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: config.apiVersion,
  });

  app.useGlobalPipes(createGlobalValidationPipe());
  app.useGlobalFilters(new GlobalHttpExceptionFilter());
  app.enableShutdownHooks();

  setupSwagger(app, config);

  return config;
}
