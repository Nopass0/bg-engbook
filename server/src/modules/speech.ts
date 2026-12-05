import { fast, requestDecision } from "@/fast";
import { Elysia, t } from "elysia";
import { db } from "@/db";
import { ApiError, auth, errors, hash } from "@/http";

const voice = t.UnionEnum(["af_heart", "am_adam", "bf_emma", "bm_george"]);
const input = t.Object({
  text: t.String({ minLength: 1, maxLength: 600 }),
  voice: t.Optional(voice),
  speed: t.Optional(t.Number({ minimum: 0.75, maximum: 1.25 })),
  hesitate: t.Optional(t.Boolean()),
  fresh: t.Optional(t.Boolean()),
});
type AudioResult = { data: Uint8Array<ArrayBuffer>; source: string };
const pending = new Map<string, Promise<AudioResult>>();
async function render(
  key: string,
  body: typeof input.static,
): Promise<AudioResult> {
  const cachePath = "/cache/audio-" + key;
  if (!body.fresh) {
    const cached = await fast(cachePath).catch(() => null);
    if (cached?.ok)
      return {
        data: new Uint8Array(await cached.arrayBuffer()),
        source: "memory",
      };
    const stored = await db.audio.findUnique({ where: { key } });
    if (stored) {
      const data = new Uint8Array(stored.data);
      void fast(cachePath, { method: "PUT", body: data }).catch(() => {});
      return { data, source: "database" };
    }
  }
  const result = await fast("/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).catch(() => null);
  if (!result?.ok)
    throw new ApiError(503, "UPSTREAM", "Озвучка временно недоступна");
  const data = new Uint8Array(await result.arrayBuffer());
  await db.audio.upsert({
    where: { key },
    update: { data },
    create: { key, data },
  });
  await fast(cachePath, { method: "PUT", body: data }).catch(() => {});
  return { data, source: "generated" };
}
export const speech = new Elysia()
  .use(auth)
  .guard({ response: errors })
  .post(
    "/speech",
    async ({ body }) => {
      const text = body.text.trim().replace(/\s+/g, " ");
      if (!text) throw new ApiError(400, "INVALID", "Введите текст");
      const normalized = {
        text,
        voice: body.voice ?? "af_heart",
        speed: body.speed ?? 1,
        hesitate: body.hesitate ?? false,
      };
      const key = hash(JSON.stringify(["kokoro-v1-int8", normalized]));
      let task = pending.get(key);
      if (body.fresh && task) {
        await task.catch(() => {});
        task = pending.get(key);
      }
      if (!task) {
        if (pending.size >= 32)
          throw new ApiError(503, "UPSTREAM", "Очередь озвучки заполнена");
        task = render(key, { ...normalized, fresh: body.fresh }).finally(() =>
          pending.delete(key),
        );
        pending.set(key, task);
      }
      const { data, source } = await task;
      return new Response(data, {
        headers: { "Content-Type": "audio/wav", "X-Audio-Cache": source },
      });
    },
    { body: input },
  )
  .post(
    "/ai/decision",
    async ({ body }) => {
      const result = await requestDecision(body);
      return { result };
    },
    {
      body: t.Object({
        text: t.String({ minLength: 1, maxLength: 4000 }),
        images: t.Optional(
          t.Array(
            t.String({
              maxLength: 1_400_000,
              pattern:
                "^data:image/(webp|png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$",
            }),
            { maxItems: 2 },
          ),
        ),
        questions: t.Record(
          t.String({ maxLength: 40 }),
          t.Union([
            t.Object({
              type: t.Literal("noul"),
              instructions: t.String({ maxLength: 600 }),
            }),
            t.Object({
              type: t.Literal("choice"),
              instructions: t.String({ maxLength: 600 }),
              criteria: t.Record(t.String(), t.Union([t.String(), t.Null()])),
            }),
            t.Object({
              type: t.Literal("score"),
              instructions: t.String({ maxLength: 600 }),
              criteria: t.Array(t.String(), { minItems: 2, maxItems: 12 }),
            }),
          ]),
        ),
      }),
    },
  );
