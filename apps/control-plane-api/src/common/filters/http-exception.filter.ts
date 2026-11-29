import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import type { Response } from "express";
import type { RequestWithId } from "../middleware/request-id.middleware";

export interface StandardErrorResponse {
  statusCode: number;
  error: string;
  message: string | string[];
  timestamp: string;
  path: string;
  requestId: string;
}

@Catch()
export class GlobalHttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalHttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<RequestWithId>();

    const requestId = request.id ?? "unknown";
    const path = request.originalUrl || request.url || "/";
    const timestamp = new Date().toISOString();

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let error = "Internal Server Error";
    let message: string | string[] = "An unexpected error occurred.";

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === "string") {
        message = exceptionResponse;
        error = HttpStatus[statusCode] ?? exception.name;
      } else if (typeof exceptionResponse === "object" && exceptionResponse !== null) {
        const body = exceptionResponse as Record<string, unknown>;
        if (typeof body.message === "string" || Array.isArray(body.message)) {
          message = body.message as string | string[];
        } else {
          message = exception.message;
        }
        error =
          typeof body.error === "string" ? body.error : (HttpStatus[statusCode] ?? exception.name);
      }
    } else {
      // Log internal failure without exposing stack trace or exception details to client
      const errMsg = exception instanceof Error ? exception.message : "Unknown error";
      this.logger.error(`Unhandled exception for requestId=${requestId}: ${errMsg}`);
    }

    const payload: StandardErrorResponse = {
      statusCode,
      error,
      message,
      timestamp,
      path,
      requestId,
    };

    response.status(statusCode).json(payload);
  }
}
