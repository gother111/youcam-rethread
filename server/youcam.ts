import type { GarmentId } from "../src/data/garments";

export const YOUCAM_BASE_URL = "https://yce-api-01.makeupar.com/s2s/v2.0";

const garmentAssets: Record<GarmentId, string> = {
  indigo: "/assets/indigo-chore-jacket.png",
  wool: "/assets/wool-field-coat.png",
  linen: "/assets/washed-linen-overshirt.png",
};

export interface YouCamTaskResult {
  status: "pending" | "running" | "success" | "failed";
  resultUrl?: string;
  error?: string;
}

export function isGarmentId(value: unknown): value is GarmentId {
  return value === "indigo" || value === "wool" || value === "linen";
}

export function normalizePublicOrigin(value: string): string {
  const url = new URL(value);
  if (url.protocol !== "https:") throw new Error("PUBLIC_APP_ORIGIN must use HTTPS");
  return url.origin;
}

export function createTaskPayload(origin: string, garmentId: GarmentId) {
  const publicOrigin = normalizePublicOrigin(origin);
  return {
    src_file_url: `${publicOrigin}/assets/model-original.png`,
    ref_file_url: `${publicOrigin}${garmentAssets[garmentId]}`,
    garment_category: "upper_body" as const,
  };
}

export function parseTaskResult(value: unknown): YouCamTaskResult {
  if (typeof value !== "object" || value === null) return { status: "failed", error: "Malformed YouCam response" };
  const root = value as Record<string, unknown>;
  const data = typeof root.data === "object" && root.data !== null ? root.data as Record<string, unknown> : {};
  const taskStatus = data.task_status;
  const results = typeof data.results === "object" && data.results !== null ? data.results as Record<string, unknown> : {};
  const resultUrl = typeof results.url === "string" ? results.url : undefined;
  const rawError = data.error ?? root.error;
  const error = typeof rawError === "string" ? rawError : undefined;

  if (taskStatus === "success" && resultUrl) return { status: "success", resultUrl };
  if (taskStatus === "failed" || taskStatus === "error" || error) return { status: "failed", error: error ?? "YouCam task failed" };
  if (taskStatus === "running" || taskStatus === "processing") return { status: "running" };
  return { status: "pending" };
}

export async function createYouCamTask(apiKey: string, origin: string, garmentId: GarmentId): Promise<string> {
  const response = await fetch(`${YOUCAM_BASE_URL}/task/cloth-v3`, {
    method: "POST",
    headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
    body: JSON.stringify(createTaskPayload(origin, garmentId)),
  });
  const body = await response.json() as { data?: { task_id?: string }; error?: string };
  if (!response.ok || !body.data?.task_id) throw new Error(body.error ?? `YouCam task creation failed with ${response.status}`);
  return body.data.task_id;
}

export async function pollYouCamTask(apiKey: string, taskId: string): Promise<YouCamTaskResult> {
  const response = await fetch(`${YOUCAM_BASE_URL}/task/cloth-v3/${encodeURIComponent(taskId)}`, {
    headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
  });
  const body: unknown = await response.json();
  if (!response.ok) return { status: "failed", error: `YouCam status request failed with ${response.status}` };
  return parseTaskResult(body);
}
