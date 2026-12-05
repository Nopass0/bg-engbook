import { Elysia } from "elysia";
import { db } from "@/db";
import { auth, errors } from "@/http";
import curriculum from "../../../shared/curriculum.json";
import grammar from "../../../shared/grammar.json";

export const progress = new Elysia()
  .use(auth)
  .guard({ response: errors })
  .get("/progress", async ({ userId }) => {
    const attempts = await db.attempt.findMany({
      where: { userId, score: { equals: db.attempt.fields.total } },
      distinct: ["chapter"],
      select: { chapter: true },
    });
    const completed = new Set(attempts.map((row) => row.chapter));
    const stages = curriculum.map((stage) => ({
      level: stage.level,
      title: stage.title,
      goal: stage.goal,
      chapters: stage.paths.map((path) => {
        const id = path.slice(
          path.lastIndexOf("/") + 1,
        ) as keyof typeof grammar;
        return {
          id,
          path,
          title: grammar[id].title,
          complete: completed.has(id),
        };
      }),
    }));
    const nextStage = stages.find((stage) =>
      stage.chapters.some((chapter) => !chapter.complete),
    );
    const core = stages.flatMap((stage) => stage.chapters);
    return {
      stages,
      level: nextStage?.level ?? "C2",
      next: nextStage?.chapters.find((chapter) => !chapter.complete) ?? null,
      done: core.filter((chapter) => chapter.complete).length,
      total: core.length,
    };
  });
