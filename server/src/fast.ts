import { ApiError } from "@/http";

export function fast(route: string, init: RequestInit = {}) {
  const token = process.env.FAST_TOKEN;
  if (!token) throw new ApiError(503, "UPSTREAM", "AI-сервис не настроен");
  const headers = new Headers(init.headers);
  headers.set("Authorization", "Bearer " + token);
  return fetch((process.env.FAST_URL ?? "http://127.0.0.1:3200") + route, {
    ...init,
    headers,
    signal: init.signal ?? AbortSignal.timeout(45000),
  });
}
export async function requestDecision(
  input: unknown,
): Promise<Record<string, unknown>> {
  const response = await fast("/decision", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(115_000),
  }).catch(() => null);
  if (!response?.ok)
    throw new ApiError(503, "UPSTREAM", "Модель D3 сейчас недоступна");
  const result: unknown = await response.json().catch(() => null);
  if (
    !result ||
    typeof result !== "object" ||
    !("answers" in result) ||
    !result.answers ||
    typeof result.answers !== "object" ||
    Array.isArray(result.answers)
  ) {
    throw new ApiError(503, "UPSTREAM", "Модель D3 вернула неполный ответ");
  }
  return result.answers as Record<string, unknown>;
}
