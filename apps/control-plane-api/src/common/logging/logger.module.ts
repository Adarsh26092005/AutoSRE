import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { LoggerModule as PinoLoggerModule } from "nestjs-pino";
import type { AppConfig } from "../../config/app.config";
import type { RequestWithId } from "../middleware/request-id.middleware";

@Module({
  imports: [
    PinoLoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const appCfg = configService.get<AppConfig>("app");
        const nodeEnv = appCfg?.nodeEnv ?? "development";
        const logLevel = appCfg?.logLevel ?? "info";
        const isDev = nodeEnv === "development";

        return {
          pinoHttp: {
            level: logLevel,
            genReqId: (req) => (req as RequestWithId).id ?? "unknown",
            redact: {
              paths: [
                "req.headers.authorization",
                "req.headers.cookie",
                'req.headers["x-api-key"]',
                'req.headers["x-agent-token"]',
                "*.password",
                "*.token",
                "*.secret",
                "*.apiKey",
                "*.api_key",
              ],
              censor: "[REDACTED]",
            },
            serializers: {
              req(req: { id?: string; method?: string; url?: string }) {
                return {
                  id: req.id,
                  method: req.method,
                  url: req.url,
                };
              },
              res(res: { statusCode?: number }) {
                return {
                  statusCode: res.statusCode,
                };
              },
            },
            customProps: (req) => ({
              requestId: (req as RequestWithId).id,
            }),
            transport: isDev
              ? {
                  target: "pino-pretty",
                  options: {
                    colorize: true,
                    singleLine: true,
                    translateTime: "SYS:standard",
                  },
                }
              : undefined,
          },
        };
      },
    }),
  ],
  exports: [PinoLoggerModule],
})
export class LoggingModule {}
