import { Inject, Injectable } from "@nestjs/common";
import type { ConfigType } from "@nestjs/config";
import { appConfig } from "../../config/app.config";
import type {
  DependencyStatusDto,
  GeneralHealthResponseDto,
  LivenessResponseDto,
  ReadinessResponseDto,
} from "./dto/health-response.dto";

@Injectable()
export class HealthService {
  constructor(
    @Inject(appConfig.KEY)
    private readonly config: ConfigType<typeof appConfig>,
  ) {}

  private getDependencyStatus(): DependencyStatusDto {
    return {
      database: "not_connected",
      redis: "not_connected",
      temporal: "not_connected",
    };
  }

  getGeneralHealth(): GeneralHealthResponseDto {
    return {
      status: "ok",
      service: this.config.serviceName,
      version: this.config.serviceVersion,
      environment: this.config.nodeEnv,
      timestamp: new Date().toISOString(),
      dependencies: this.getDependencyStatus(),
    };
  }

  getLiveness(): LivenessResponseDto {
    return {
      status: "ok",
      timestamp: new Date().toISOString(),
    };
  }

  getReadiness(): ReadinessResponseDto {
    return {
      status: "ready",
      initialized: true,
      timestamp: new Date().toISOString(),
      dependencies: this.getDependencyStatus(),
    };
  }
}
