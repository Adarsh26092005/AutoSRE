import { registerAs } from "@nestjs/config";

export interface AppConfig {
  nodeEnv: string;
  port: number;
  apiPrefix: string;
  apiVersion: string;
  corsOrigins: string[];
  logLevel: string;
  swaggerEnabled: boolean;
  bodyLimit: string;
  serviceName: string;
  serviceVersion: string;
}

export function parseCorsOrigins(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);
}

export const appConfig = registerAs("app", (): AppConfig => {
  const nodeEnv = process.env.NODE_ENV ?? "development";
  return {
    nodeEnv,
    port: Number(process.env.PORT ?? 4000),
    apiPrefix: (process.env.API_PREFIX ?? "api").replace(/^\/+|\/+$/g, ""),
    apiVersion: (process.env.API_VERSION ?? "1").replace(/^v/i, ""),
    corsOrigins: parseCorsOrigins(process.env.CORS_ORIGINS ?? "http://localhost:3000"),
    logLevel: process.env.LOG_LEVEL ?? (nodeEnv === "test" ? "silent" : "info"),
    swaggerEnabled:
      process.env.SWAGGER_ENABLED !== undefined && process.env.SWAGGER_ENABLED !== ""
        ? process.env.SWAGGER_ENABLED === "true"
        : nodeEnv !== "production",
    bodyLimit: process.env.BODY_LIMIT ?? "1mb",
    serviceName: "@autosre/control-plane-api",
    serviceVersion: "0.0.0",
  };
});
