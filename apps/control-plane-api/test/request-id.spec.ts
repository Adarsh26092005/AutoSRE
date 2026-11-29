import { resolveSafeRequestId } from "../src/common/middleware/request-id.middleware";

describe("resolveSafeRequestId", () => {
  it("preserves a valid incoming request ID", () => {
    expect(resolveSafeRequestId("req-abc-123_XYZ")).toBe("req-abc-123_XYZ");
  });

  it("generates a UUID when header is missing", () => {
    const id = resolveSafeRequestId(undefined);
    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);
  });

  it("replaces unsafe or oversized request IDs", () => {
    const unsafe = resolveSafeRequestId("bad\nheader<script>");
    expect(unsafe).not.toContain("<script>");
    expect(unsafe).toMatch(/^[0-9a-f-]{36}$/i);

    const oversized = resolveSafeRequestId("a".repeat(100));
    expect(oversized.length).toBe(36);
  });
});
