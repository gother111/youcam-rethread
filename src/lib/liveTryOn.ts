import type { GarmentId } from "../data/garments";

interface StartResponse {
  taskId?: string;
  error?: string;
}

interface PollResponse {
  status?: "pending" | "running" | "success" | "failed";
  resultUrl?: string;
  error?: string;
}

const wait = (milliseconds: number) => new Promise((resolve) => window.setTimeout(resolve, milliseconds));

export async function requestLiveTryOn(garmentId: GarmentId): Promise<string> {
  const started = await fetch("/api/try-on", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ garmentId }),
  });
  const startBody = (await started.json()) as StartResponse;
  if (!started.ok || !startBody.taskId) throw new Error(startBody.error ?? "YouCam task could not be created");

  for (let attempt = 0; attempt < 45; attempt += 1) {
    await wait(2_000);
    const polled = await fetch(`/api/try-on?taskId=${encodeURIComponent(startBody.taskId)}`);
    const pollBody = (await polled.json()) as PollResponse;
    if (!polled.ok) throw new Error(pollBody.error ?? "YouCam task status could not be read");
    if (pollBody.status === "success" && pollBody.resultUrl) return pollBody.resultUrl;
    if (pollBody.status === "failed") throw new Error(pollBody.error ?? "YouCam could not generate this preview");
  }

  throw new Error("YouCam task did not finish within 90 seconds");
}
