import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";
import {
  GeneralHealthResponseDto,
  LivenessResponseDto,
  ReadinessResponseDto,
} from "./dto/health-response.dto";
import { HealthService } from "./health.service";

@ApiTags("Health")
@Controller({ path: "health", version: "1" })
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ApiOperation({
    summary: "General service health",
    description:
      "Returns service identity, version, environment-safe metadata, and honest dependency connection status.",
  })
  @ApiOkResponse({ type: GeneralHealthResponseDto })
  getHealth(): GeneralHealthResponseDto {
    return this.healthService.getGeneralHealth();
  }

  @Get("live")
  @ApiOperation({
    summary: "Liveness probe",
    description: "Confirms that the Control Plane API process is alive.",
  })
  @ApiOkResponse({ type: LivenessResponseDto })
  getLiveness(): LivenessResponseDto {
    return this.healthService.getLiveness();
  }

  @Get("ready")
  @ApiOperation({
    summary: "Readiness probe",
    description:
      "Confirms that the API has completed initialization. Reports disconnected backing services honestly as not_connected.",
  })
  @ApiOkResponse({ type: ReadinessResponseDto })
  getReadiness(): ReadinessResponseDto {
    return this.healthService.getReadiness();
  }
}
