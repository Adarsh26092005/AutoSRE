import { parseCorsOrigins } from "../src/config/app.config";
import { LogLevel, NodeEnvironment, validateEnv } from "../src/config/env.validation";

describe("validateEnv", () => {
  it("applies sensible defaults when optional variables are omitted", () => {
    const result = validateEnv({});
    expect(result.NODE_ENV).toBe(NodeEnvironment.Development);
    expect(result.PORT).toBe(4000);
    expect(result.API_PREFIX).toBe("api");
    expect(result.API_VERSION).toBe("1");
    expect(result.CORS_ORIGINS).toBe("http://localhost:3000");
    expect(result.LOG_LEVEL).toBe(LogLevel.Info);
    expect(result.SWAGGER_ENABLED).toBe(true);
    expect(result.BODY_LIMIT).toBe("1mb");
  });

  it("rejects an invalid NODE_ENV", () => {
    expect(() => validateEnv({ NODE_ENV: "invalid_env" })).toThrow(
      /Invalid environment configuration/,
    );
  });

  it("rejects an out-of-range or non-numeric PORT", () => {
    expect(() => validateEnv({ PORT: "70000" })).toThrow(/Invalid environment configuration/);
    expect(() => validateEnv({ PORT: "abc" })).toThrow(/Invalid environment configuration/);
  });

  it("rejects an invalid LOG_LEVEL", () => {
    expect(() => validateEnv({ LOG_LEVEL: "verbose" })).toThrow(
      /Invalid environment configuration/,
    );
  });

  it("rejects non-boolean SWAGGER_ENABLED", () => {
    expect(() => validateEnv({ SWAGGER_ENABLED: "yes" })).toThrow(
      /Invalid environment configuration/,
    );
  });

  it("rejects wildcard CORS_ORIGINS in production", () => {
    expect(() =>
      validateEnv({
        NODE_ENV: "production",
        CORS_ORIGINS: "*",
      }),
    ).toThrow(/CORS_ORIGINS cannot contain '\*' in production/);
  });

  it("parses comma-separated CORS origins cleanly", () => {
    expect(parseCorsOrigins("https://app.autosre.io, https://admin.autosre.io ")).toEqual([
      "https://app.autosre.io",
      "https://admin.autosre.io",
    ]);
  });
});
