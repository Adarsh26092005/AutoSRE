import { ApiProperty } from "@nestjs/swagger";

export type DependencyConnectionState = "not_connected";

export class DependencyStatusDto {
  @ApiProperty({ example: "not_connected", enum: ["not_connected"] })
  database!: DependencyConnectionState;

  @ApiProperty({ example: "not_connected", enum: ["not_connected"] })
  redis!: DependencyConnectionState;

  @ApiProperty({ example: "not_connected", enum: ["not_connected"] })
  temporal!: DependencyConnectionState;
}

export class GeneralHealthResponseDto {
  @ApiProperty({ example: "ok" })
  status!: "ok";

  @ApiProperty({ example: "@autosre/control-plane-api" })
  service!: string;

  @ApiProperty({ example: "0.0.0" })
  version!: string;

  @ApiProperty({ example: "development" })
  environment!: string;

  @ApiProperty({ example: "2026-11-29T12:00:00.000Z" })
  timestamp!: string;

  @ApiProperty({ type: DependencyStatusDto })
  dependencies!: DependencyStatusDto;
}

export class LivenessResponseDto {
  @ApiProperty({ example: "ok" })
  status!: "ok";

  @ApiProperty({ example: "2026-11-29T12:00:00.000Z" })
  timestamp!: string;
}

export class ReadinessResponseDto {
  @ApiProperty({ example: "ready" })
  status!: "ready";

  @ApiProperty({ example: true })
  initialized!: boolean;

  @ApiProperty({ example: "2026-11-29T12:00:00.000Z" })
  timestamp!: string;

  @ApiProperty({ type: DependencyStatusDto })
  dependencies!: DependencyStatusDto;
}
