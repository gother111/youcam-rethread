import { describe, expect, it } from "vitest";
import { createTaskPayload, isGarmentId, normalizePublicOrigin, parseTaskResult } from "../server/youcam";

describe("YouCam adapter", () => {
  it("builds the documented cloth-v3 payload from project-owned public assets", () => {
    expect(createTaskPayload("https://rethread.example/ignored", "indigo")).toEqual({
      src_file_url: "https://rethread.example/assets/model-original.png",
      ref_file_url: "https://rethread.example/assets/indigo-chore-jacket.png",
      garment_category: "upper_body",
    });
  });

  it("rejects non-HTTPS live origins", () => {
    expect(() => normalizePublicOrigin("http://localhost:5173")).toThrow(/HTTPS/);
  });

  it("restricts task creation to the visible catalog", () => {
    expect(isGarmentId("linen")).toBe(true);
    expect(isGarmentId("https://untrusted.example/image.png")).toBe(false);
  });

  it("parses successful and failed task states without exposing credentials", () => {
    expect(parseTaskResult({ data: { task_status: "success", results: { url: "https://result.example/out.png" } } })).toEqual({
      status: "success",
      resultUrl: "https://result.example/out.png",
    });
    expect(parseTaskResult({ data: { task_status: "failed", error: "error_invalid_ref" } })).toEqual({
      status: "failed",
      error: "error_invalid_ref",
    });
  });
});
