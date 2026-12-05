import { treaty } from "@elysiajs/eden";
import type { App } from "../../server/src/app";
import { create } from "zustand";
import { persist } from "zustand/middleware";
export const voices = {
  af_heart: "Heart · американский",
  am_adam: "Adam · американский",
  bf_emma: "Emma · британский",
  bm_george: "George · британский",
} as const;
export type Voice = keyof typeof voices;
export const session = create<{
  token: string;
  setToken: (token: string) => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
  voice: Voice;
  speed: number;
  setVoice: (voice: Voice) => void;
  setSpeed: (speed: number) => void;
}>()(
  persist(
    (set) => ({
      token: "",
      setToken: (token) => set({ token }),
      theme: "dark",
      voice: "af_heart",
      speed: 1,
      setVoice: (voice) => set({ voice }),
      setSpeed: (speed) => set({ speed }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
    }),
    { name: "engbook" },
  ),
);
const headers = (): Record<string, string> =>
  session.getState().token
    ? { authorization: "Bearer " + session.getState().token }
    : {};
export const api = treaty<App>(
  typeof window === "undefined"
    ? "http://127.0.0.1:3100"
    : window.location.origin + "/backend",
  { headers },
);
export class RequestError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}
export function unwrap<T>(response: {
  data: T | null;
  error: { status: number; value: unknown } | null;
}): T {
  if (response.error) {
    const value = response.error.value as {
      code?: string;
      message?: string;
    } | null;
    throw new RequestError(
      response.error.status,
      value?.code ?? "INTERNAL",
      value?.message ?? "Ошибка запроса",
    );
  }
  return response.data as T;
}
let activeAudio: HTMLAudioElement | undefined;
let pendingAudio: AbortController | undefined;
export async function audio(text: string, voice = session.getState().voice) {
  pendingAudio?.abort();
  activeAudio?.dispatchEvent(new Event("ended"));
  activeAudio?.pause();
  const job = new AbortController();
  pendingAudio = job;
  const response = await fetch("/backend/speech", {
    method: "POST",
    headers: { ...headers(), "Content-Type": "application/json" },
    body: JSON.stringify({ text, voice, speed: session.getState().speed }),
    signal: job.signal,
  }).catch((error) => {
    if (job.signal.aborted) return null;
    throw error;
  });
  if (!response || job.signal.aborted) return;
  if (!response.ok)
    throw Error((await response.json()).message ?? "Озвучка недоступна");
  const blob = await response.blob().catch((error) => {
    if (job.signal.aborted) return null;
    throw error;
  });
  if (!blob || job.signal.aborted) return;
  const url = URL.createObjectURL(blob);
  const player = new Audio(url);
  activeAudio = player;
  player.addEventListener("ended", () => URL.revokeObjectURL(url), {
    once: true,
  });
  player.addEventListener("error", () => URL.revokeObjectURL(url), {
    once: true,
  });
  try {
    await player.play();
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
}
export const me = () => api.me.get().then(unwrap);
export const words = () => api.words.get().then(unwrap);
export async function avatar() {
  const result = await fetch("/backend/me/avatar", { headers: headers() });
  if (!result.ok) return null;
  return result.blob();
}
export async function uploadAvatar(file: File) {
  const form = new FormData();
  form.append("file", file);
  const result = await fetch("/backend/me/avatar", {
    method: "PUT",
    headers: headers(),
    body: form,
  });
  if (!result.ok)
    throw Error((await result.json()).message ?? "Ошибка загрузки");
}
