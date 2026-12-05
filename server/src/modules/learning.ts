import { Elysia, t } from "elysia";
import { createEmptyCard, fsrs, Rating, type Card } from "ts-fsrs";
import { db } from "@/db";
import { feedbackMode, reviewAnswer } from "@/modules/decision-feedback";
import { ApiError, auth, errors, requirePremium } from "@/http";
import grammar from "../../../shared/grammar.json";
import chapterNotes from "../../../shared/lesson-notes.json";
const lessons = new Map(Object.entries(grammar));
const notes = new Map(Object.entries(chapterNotes));
const newCard = () => JSON.parse(JSON.stringify(createEmptyCard()));
function getLesson(id: string, isSubscriber: boolean) {
  const lesson = lessons.get(id);
  if (!lesson) throw new ApiError(404, "NOT_FOUND", "Глава не найдена");
  if (lesson.premium) requirePremium(isSubscriber);
  return lesson;
}
export const learning = new Elysia()
  .use(auth)
  .guard({ response: errors })
  .get("/chapters/:id", ({ params, isSubscriber }) => {
    const { questions, ...lesson } = getLesson(params.id, isSubscriber);
    return {
      ...lesson,
      notes: notes.get(params.id),
      questions: questions.map((question) => ({
        kind: question.kind,
        prompt: question.prompt,
        options: question.options,
        targets: "targets" in question ? question.targets : undefined,
      })),
    };
  })
  .post(
    "/chapters/:id/feedback",
    async ({ params, body, isSubscriber }) => {
      getLesson(params.id, isSubscriber);
      const exercise = notes.get(params.id)?.free;
      if (!exercise)
        throw new ApiError(
          404,
          "NOT_FOUND",
          "У упражнения нет свободного ответа",
        );
      const answer = body.answer.trim();
      if (answer.length < 3)
        throw new ApiError(400, "INVALID", "Введите предложение");
      return reviewAnswer(exercise, answer, body.mode ?? "rule");
    },
    {
      body: t.Object({
        answer: t.String({ minLength: 3, maxLength: 600 }),
        mode: t.Optional(feedbackMode),
      }),
    },
  )
  .post(
    "/chapters/:id/attempt",
    async ({ params, userId, isSubscriber, body }) => {
      const { questions } = getLesson(params.id, isSubscriber);
      const vocabulary = notes.get(params.id)?.vocabulary ?? [];
      const normalize = (s: string) =>
        s
          .normalize("NFKC")
          .trim()
          .toLowerCase()
          .replace(/[‘’]/g, "'")
          .replace(/\s*([/|+;])\s*/g, "$1")
          .replace(/\s+/g, " ");
      const correct = questions.map(
        (question, i) =>
          normalize(body.answers[i] ?? "") === normalize(question.answer),
      );
      const score = correct.filter(Boolean).length;
      const reward = await db.$transaction(async (tx) => {
        await tx.$queryRaw`SELECT id FROM "User" WHERE id = ${userId} FOR UPDATE`;
        const passed = score === questions.length;
        const first =
          passed &&
          !(await tx.attempt.findFirst({
            where: {
              userId,
              chapter: params.id,
              score: { equals: tx.attempt.fields.total },
            },
          }));
        await tx.attempt.create({
          data: { userId, chapter: params.id, score, total: questions.length },
        });
        if (!passed) return { xp: 0, words: 0 };
        if (first) {
          const user = await tx.user.findUniqueOrThrow({
            where: { id: userId },
          });
          const xp = user.xp + 30,
            level = 1 + Math.floor(xp / 100);
          await tx.user.update({
            where: { id: userId },
            data: { xp, level, nextLevelXp: level * 100 },
          });
        }
        const added = vocabulary.length
          ? await tx.word.createMany({
              data: vocabulary.map(({ term, translation }) => ({
                userId,
                term: term.toLowerCase(),
                translation,
                card: newCard(),
              })),
              skipDuplicates: true,
            })
          : { count: 0 };
        return { xp: first ? 30 : 0, words: added.count };
      });
      return {
        score,
        total: questions.length,
        correct,
        reward,
        solutions: questions.map((question) => question.answer),
      };
    },
    {
      body: t.Object({
        answers: t.Array(t.String({ maxLength: 500 }), { maxItems: 20 }),
      }),
    },
  )
  .get("/words", async ({ userId }) => {
    const rows = await db.word.findMany({
      where: { userId },
      orderBy: { term: "asc" },
    });
    return rows.map(({ id, term, translation, card }) => ({
      id,
      term,
      translation,
      due: (card as unknown as Card).due,
    }));
  })
  .post(
    "/words",
    async ({ userId, body }) => {
      const term = body.term.trim().toLowerCase(),
        translation = body.translation.trim();
      if (!term || !translation)
        throw new ApiError(400, "INVALID", "Заполните слово и перевод");
      await db.word.upsert({
        where: { userId_term: { userId, term } },
        update: { translation },
        create: {
          userId,
          term,
          translation,
          card: newCard(),
        },
      });
      return { ok: true };
    },
    {
      body: t.Object({
        term: t.String({ maxLength: 150 }),
        translation: t.String({ maxLength: 300 }),
      }),
    },
  )
  .post(
    "/words/:id/review",
    async ({ userId, params, body }) => {
      const word = await db.word.findFirst({
        where: { userId, id: params.id },
      });
      if (!word) throw new ApiError(404, "NOT_FOUND", "Слово не найдено");
      const card = word.card as unknown as Card;
      const now = new Date();
      const next = fsrs().next(
        {
          ...card,
          due: new Date(card.due),
          last_review: card.last_review
            ? new Date(card.last_review)
            : undefined,
        },
        now,
        Rating[body.rating],
      ).card;
      const changed = await db.word.updateMany({
        where: { id: word.id, userId, card: { equals: word.card! } },
        data: { card: JSON.parse(JSON.stringify(next)) },
      });
      if (!changed.count)
        throw new ApiError(409, "CONFLICT", "Карточка уже обновлена");
      return { due: next.due.toISOString() };
    },
    {
      body: t.Object({
        rating: t.UnionEnum(["Again", "Hard", "Good", "Easy"]),
      }),
    },
  );
