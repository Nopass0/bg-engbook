import { pictureFeedback } from "@/modules/picture-feedback";
import { progress } from "@/modules/progress";
import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { openapi } from "@elysiajs/openapi";
import { ApiError, type ErrorBody } from "@/http";
import { accounts, profile, admin } from "@/modules/accounts";
import { learning } from "@/modules/learning";
import { speech } from "@/modules/speech";
const app = new Elysia()
  .use(
    cors({
      origin: process.env.WEB_ORIGIN?.split(",") ?? [
        "http://127.0.0.1:3000",
        "http://localhost:3000",
      ],
      allowedHeaders: ["Authorization", "Content-Type"],
      exposeHeaders: ["X-Audio-Cache"],
    }),
  )
  .onError({ as: "global" }, ({ error, code, set }): ErrorBody => {
    if (error instanceof ApiError) {
      set.status = error.statusCode;
      return { code: error.code, message: error.message };
    }
    if (code === "VALIDATION") {
      set.status = 422;
      return { code: "INVALID", message: "Проверьте поля запроса" };
    }
    if (code === "NOT_FOUND") {
      set.status = 404;
      return { code: "NOT_FOUND", message: "Маршрут не найден" };
    }
    if (code === "PARSE") {
      set.status = 400;
      return { code: "INVALID", message: "Некорректный запрос" };
    }
    console.error(error);
    set.status = 500;
    return { code: "INTERNAL", message: "Ошибка сервера" };
  })
  .get("/health", () => ({ ok: true }))
  .use(accounts)
  .use(profile)
  .use(admin)
  .use(learning)
  .use(progress)
  .use(pictureFeedback)
  .use(speech);
export type App = typeof app;
export function start() {
  const dev =
    process.env.ENGBOOK_LOCAL_DEV === "1" &&
    process.env.NODE_ENV !== "production";
  if (dev)
    app.use(
      openapi({
        path: "/openapi",
        provider: "swagger-ui",
        documentation: { info: { title: "ENGBOOK API", version: "1.0.0" } },
      }),
    );
  return app.listen({
    hostname: dev ? "127.0.0.1" : (process.env.HOST ?? "127.0.0.1"),
    port: Number(process.env.PORT ?? 3100),
    idleTimeout: 125,
  });
}
