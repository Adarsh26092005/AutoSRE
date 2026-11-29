import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

export const REQUEST_ID_HEADER = "x-request-id";
const SAFE_REQUEST_ID_PATTERN = /^[a-zA-Z0-9._-]{1,64}$/;

export interface RequestWithId extends Omit<Request, "id"> {
  id?: string;
}

export function resolveSafeRequestId(headerValue: string | string[] | undefined): string {
  const candidate = Array.isArray(headerValue) ? headerValue[0] : headerValue;
  if (candidate && SAFE_REQUEST_ID_PATTERN.test(candidate)) {
    return candidate;
  }
  return randomUUID();
}

export function requestIdMiddleware(req: RequestWithId, res: Response, next: NextFunction): void {
  const requestId = resolveSafeRequestId(req.headers[REQUEST_ID_HEADER]);
  req.id = requestId;
  res.setHeader(REQUEST_ID_HEADER, requestId);
  next();
}
