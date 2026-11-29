import "reflect-metadata";
import { Logger } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { configureApp } from "./app.factory";
import { AppModule } from "./app.module";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const config = configureApp(app);

  await app.listen(config.port);

  const logger = new Logger("Bootstrap");
  logger.log(
    `${config.serviceName} listening on port ${config.port} (/${config.apiPrefix}/v${config.apiVersion})`,
  );
}

void bootstrap();
