import { createYouCamTask, isGarmentId, pollYouCamTask } from "../server/youcam";

const TASK_ID = /^[A-Za-z0-9_-]{10,300}$/;

interface ApiRequest {
  method?: string;
  body?: unknown;
  query: Record<string, string | string[] | undefined>;
}

interface ApiResponse {
  setHeader(name: string, value: string): ApiResponse;
  status(code: number): ApiResponse;
  json(value: unknown): unknown;
}

function send(response: ApiResponse, status: number, value: unknown) {
  response.setHeader("cache-control", "no-store");
  response.setHeader("content-type", "application/json; charset=utf-8");
  response.setHeader("x-content-type-options", "nosniff");
  return response.status(status).json(value);
}

export default async function handler(request: ApiRequest, response: ApiResponse) {
  const apiKey = process.env.YOUCAM_API_KEY;
  if (!apiKey) return send(response, 503, { error: "Live YouCam mode is not configured" });

  try {
    if (request.method === "POST") {
      const body = typeof request.body === "object" && request.body !== null ? request.body as Record<string, unknown> : {};
      const garmentId = body.garmentId;
      if (!isGarmentId(garmentId)) return send(response, 400, { error: "Unknown garment" });
      const origin = process.env.PUBLIC_APP_ORIGIN;
      if (!origin) return send(response, 503, { error: "PUBLIC_APP_ORIGIN is not configured" });
      const taskId = await createYouCamTask(apiKey, origin, garmentId);
      return send(response, 202, { taskId });
    }

    if (request.method === "GET") {
      const rawTaskId = Array.isArray(request.query.taskId) ? request.query.taskId[0] : request.query.taskId;
      if (!rawTaskId || !TASK_ID.test(rawTaskId)) return send(response, 400, { error: "Invalid task ID" });
      return send(response, 200, await pollYouCamTask(apiKey, rawTaskId));
    }

    response.setHeader("allow", "GET, POST");
    return send(response, 405, { error: "Method not allowed" });
  } catch (reason) {
    const message = reason instanceof Error ? reason.message : "YouCam request failed";
    return send(response, 502, { error: message.replace(/Bearer\s+\S+/gi, "Bearer [redacted]") });
  }
}
