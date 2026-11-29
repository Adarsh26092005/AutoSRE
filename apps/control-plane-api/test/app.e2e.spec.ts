import "reflect-metadata";
import { Body, Controller, Get, type INestApplication, Post } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { IsInt, IsString, Min } from "class-validator";
import request from "supertest";
import { configureApp } from "../src/app.factory";
import { AppModule } from "../src/app.module";

class TestValidationDto {
  @IsString()
  name!: string;

  @IsInt()
  @Min(1)
  count!: number;
}

@Controller({ path: "test-validation", version: "1" })
class TestValidationController {
  @Post()
  echo(@Body() body: TestValidationDto) {
    return { received: body };
  }

  @Get("crash")
  crash(): never {
    throw new Error("Sensitive internal database error details");
  }
}

describe("Control Plane API (e2e)", () => {
  let app: INestApplication;

  beforeAll(async () => {
    process.env.NODE_ENV = "test";
    process.env.LOG_LEVEL = "silent";
    process.env.SWAGGER_ENABLED = "true";

    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
      controllers: [TestValidationController],
    }).compile();

    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("GET /api/v1/health returns service identity and disconnected dependencies", async () => {
    const res = await request(app.getHttpServer()).get("/api/v1/health").expect(200);

    expect(res.body).toMatchObject({
      status: "ok",
      service: "@autosre/control-plane-api",
      version: "0.0.0",
      environment: "test",
      dependencies: {
        database: "not_connected",
        redis: "not_connected",
        temporal: "not_connected",
      },
    });
    expect(typeof res.body.timestamp).toBe("string");
    expect(res.headers["x-request-id"]).toBeDefined();
  });

  it("GET /api/v1/health/live confirms process liveness", async () => {
    const res = await request(app.getHttpServer()).get("/api/v1/health/live").expect(200);
    expect(res.body.status).toBe("ok");
    expect(typeof res.body.timestamp).toBe("string");
  });

  it("GET /api/v1/health/ready confirms initialization without faking backing services", async () => {
    const res = await request(app.getHttpServer()).get("/api/v1/health/ready").expect(200);
    expect(res.body).toMatchObject({
      status: "ready",
      initialized: true,
      dependencies: {
        database: "not_connected",
        redis: "not_connected",
        temporal: "not_connected",
      },
    });
  });

  it("propagates a valid x-request-id header and sanitizes invalid ones", async () => {
    const validRes = await request(app.getHttpServer())
      .get("/api/v1/health/live")
      .set("x-request-id", "trace-12345")
      .expect(200);
    expect(validRes.headers["x-request-id"]).toBe("trace-12345");

    const invalidRes = await request(app.getHttpServer())
      .get("/api/v1/health/live")
      .set("x-request-id", "invalid space!")
      .expect(200);
    expect(invalidRes.headers["x-request-id"]).not.toBe("invalid space!");
    expect(invalidRes.headers["x-request-id"]).toMatch(/^[0-9a-f-]{36}$/i);
  });

  it("returns standard error payload with requestId on 404", async () => {
    const res = await request(app.getHttpServer())
      .get("/api/v1/nonexistent-route")
      .set("x-request-id", "err-req-1")
      .expect(404);

    expect(res.body).toMatchObject({
      statusCode: 404,
      path: "/api/v1/nonexistent-route",
      requestId: "err-req-1",
    });
    expect(typeof res.body.timestamp).toBe("string");
    expect(res.body.stack).toBeUndefined();
  });

  it("does not leak internal exception details on 500 errors", async () => {
    const res = await request(app.getHttpServer()).get("/api/v1/test-validation/crash").expect(500);

    expect(res.body).toMatchObject({
      statusCode: 500,
      error: "Internal Server Error",
      message: "An unexpected error occurred.",
    });
    expect(JSON.stringify(res.body)).not.toContain("Sensitive internal database error details");
  });

  it("rejects unexpected properties and validates DTO types", async () => {
    const badRes = await request(app.getHttpServer())
      .post("/api/v1/test-validation")
      .send({ name: "incident", count: 2, unexpectedField: true })
      .expect(400);

    expect(badRes.body.statusCode).toBe(400);
    expect(JSON.stringify(badRes.body.message)).toContain("unexpectedField");

    const okRes = await request(app.getHttpServer())
      .post("/api/v1/test-validation")
      .send({ name: "incident", count: 2 })
      .expect(201);

    expect(okRes.body).toEqual({
      received: { name: "incident", count: 2 },
    });
  });

  it("serves Swagger OpenAPI JSON at /api/docs-json", async () => {
    const res = await request(app.getHttpServer()).get("/api/docs-json").expect(200);
    expect(res.body.info.title).toBe("AutoSRE Control Plane API");
    expect(res.body.info.version).toBe("1.0");
    expect(res.body.paths["/api/v1/health"]).toBeDefined();
  });

  it("enforces CORS allowlist and rejects unintended origins", async () => {
    const allowed = await request(app.getHttpServer())
      .get("/api/v1/health/live")
      .set("Origin", "http://localhost:3000")
      .expect(200);
    expect(allowed.headers["access-control-allow-origin"]).toBe("http://localhost:3000");

    const blocked = await request(app.getHttpServer())
      .get("/api/v1/health/live")
      .set("Origin", "https://untrusted.example.com")
      .expect(200);
    expect(blocked.headers["access-control-allow-origin"]).toBeUndefined();
  });
});

describe("Control Plane API Swagger disabled (e2e)", () => {
  let app: INestApplication;

  beforeAll(async () => {
    process.env.NODE_ENV = "test";
    process.env.LOG_LEVEL = "silent";
    process.env.SWAGGER_ENABLED = "false";

    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("does not expose /api/docs-json when SWAGGER_ENABLED=false", async () => {
    await request(app.getHttpServer()).get("/api/docs-json").expect(404);
  });
});
