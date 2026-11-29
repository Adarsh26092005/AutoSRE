import { plainToInstance, Transform } from "class-transformer";
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
  validateSync,
} from "class-validator";

export enum NodeEnvironment {
  Development = "development",
  Test = "test",
  Staging = "staging",
  Production = "production",
}

export enum LogLevel {
  Fatal = "fatal",
  Error = "error",
  Warn = "warn",
  Info = "info",
  Debug = "debug",
  Trace = "trace",
  Silent = "silent",
}

export class EnvironmentVariables {
  @IsOptional()
  @IsEnum(NodeEnvironment)
  NODE_ENV: NodeEnvironment = NodeEnvironment.Development;

  @IsOptional()
  @Transform(({ value }: { value: unknown }) => {
    if (value === undefined || value === "") return 4000;
    const parsed = Number(value);
    return Number.isNaN(parsed) ? value : parsed;
  })
  @IsInt()
  @Min(1)
  @Max(65535)
  PORT: number = 4000;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  API_PREFIX: string = "api";

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  API_VERSION: string = "1";

  @IsOptional()
  @IsString()
  CORS_ORIGINS: string = "http://localhost:3000";

  @IsOptional()
  @IsEnum(LogLevel)
  LOG_LEVEL: LogLevel = LogLevel.Info;

  @IsOptional()
  @Transform(({ value }: { value: unknown }) => {
    if (value === undefined || value === "") return true;
    if (value === true || value === "true") return true;
    if (value === false || value === "false") return false;
    return value;
  })
  @IsBoolean()
  SWAGGER_ENABLED: boolean = true;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  BODY_LIMIT: string = "1mb";
}

export function validateEnv(config: Record<string, unknown>): EnvironmentVariables {
  const validated = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: false,
  });

  const errors = validateSync(validated, {
    skipMissingProperties: false,
    whitelist: true,
  });

  if (errors.length > 0) {
    const invalidFields = errors.map((e) => {
      const constraints = e.constraints ? Object.values(e.constraints).join("; ") : "invalid";
      return `${e.property}: ${constraints}`;
    });
    throw new Error(`Invalid environment configuration: ${invalidFields.join(" | ")}`);
  }

  if (validated.NODE_ENV === NodeEnvironment.Production) {
    const origins = validated.CORS_ORIGINS.split(",")
      .map((o) => o.trim())
      .filter(Boolean);
    if (origins.includes("*")) {
      throw new Error(
        "Invalid environment configuration: CORS_ORIGINS cannot contain '*' in production.",
      );
    }
  }

  return validated;
}
