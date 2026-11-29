import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { LoggingModule } from "./common/logging/logger.module";
import { appConfig } from "./config/app.config";
import { validateEnv } from "./config/env.validation";
import { HealthModule } from "./modules/health/health.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [appConfig],
      validate: validateEnv,
    }),
    LoggingModule,
    HealthModule,
  ],
})
export class AppModule {}
