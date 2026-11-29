import type { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import type { AppConfig } from "./app.config";

export function setupSwagger(app: INestApplication, config: AppConfig): void {
  if (!config.swaggerEnabled) {
    return;
  }

  const documentConfig = new DocumentBuilder()
    .setTitle("AutoSRE Control Plane API")
    .setDescription(
      "Core SaaS Control Plane API for AutoSRE — AI-Powered Autonomous Incident Investigation and Verified Recovery System.",
    )
    .setVersion("1.0")
    .addTag("Health", "Service liveness, readiness, and metadata endpoints")
    .build();

  const document = SwaggerModule.createDocument(app, documentConfig);
  SwaggerModule.setup(`${config.apiPrefix}/docs`, app, document);
}
