import assert from "node:assert/strict";
import { SQL } from "bun";
import { treaty } from "@elysiajs/eden";
import type { App } from "@/app";
import grammar from "../shared/grammar.json";

const endpoint = process.env.SMOKE_URL ?? "http://127.0.0.1:3000/backend";
const login = "study_" + crypto.randomUUID().slice(0, 8);
const secret = (
  await Bun.file(new URL("../.local/dev.env", import.meta.url)).text()
)
  .match(/^PG_PASSWORD=(.+)$/m)?.[1]
  .trim();
const database = new SQL(
  "postgresql://engbook:" + secret + "@127.0.0.1:55432/engbook",
);
try {
  const registration = await treaty<App>(endpoint).auth.register.post({
    login,
    password: crypto.randomUUID(),
  });
  assert.equal(registration.status, 200, JSON.stringify(registration.error));
  const client = treaty<App>(endpoint, {
    headers: { authorization: "Bearer " + registration.data!.token },
  });
  const initial = (await client.progress.get()).data;
  assert.equal(initial?.next?.id, "first-steps");
  for (const id of [
    "first-steps",
    "survival-questions",
    "present-simple",
    "present-continuous",
  ] as const) {
    const chapter = client.chapters({ id });
    const history = await chapter.attempt.post({
      answers: grammar[id].questions.map((item) => item.answer),
    });
    assert.equal(
      history.data?.score,
      grammar[id].questions.length,
      JSON.stringify(history.error),
    );
  }
  const advanced = (await client.progress.get()).data;
  assert.equal(advanced?.level, "A2");
  assert.equal(advanced?.next?.id, "past-simple");
  assert.equal((await client.me.get()).data?.xp, 120);
  assert.ok(
    (await client.words.get()).data?.some(
      (word) => word.term === "nice to meet you",
    ),
  );
  const again = await client
    .chapters({ id: "first-steps" })
    .attempt.post({
      answers: grammar["first-steps"].questions.map((item) => item.answer),
    });
  assert.deepEqual(again.data?.reward, { xp: 0, words: 0 });
  if (process.argv.includes("--all")) {
    for (const stage of advanced.stages.slice(1)) {
      for (const planned of stage.chapters) {
        const id = planned.id as keyof typeof grammar;
        const chapter = client.chapters({ id });
        const response = await chapter.attempt.post({
          answers: grammar[id].questions.map((question) => question.answer),
        });
        assert.equal(response.data?.score, grammar[id].questions.length);
      }
    }
    const finished = (await client.progress.get()).data;
    assert.equal(finished?.level, "C2");
    assert.equal(finished?.next, null);
    assert.equal(finished?.done, finished?.total);
    console.log("OK: completed all core stages through C2");
  }
  if (process.argv.includes("--d3")) {
    const chapter = client.chapters({ id: "past-simple" });
    for (const mode of ["rule", "diagnosis", "identify"] as const) {
      const decision = await chapter.feedback.post({
        answer: "Did he get a message yesterday?",
        mode,
      });
      assert.equal(decision.status, 200, JSON.stringify(decision.error));
      assert.ok(decision.data?.title);
      console.log(mode, decision.data?.title);
    }
    const scene = await chapter.picture.get();
    assert.equal(scene.status, 200);
    for (const payload of [
      { kind: "describe", answer: "He found a letter in the mailbox." },
      { kind: "point", x: 0.6, y: 0.47 },
    ] as const) {
      const decision = await chapter.picture.post(payload);
      assert.equal(decision.status, 200, JSON.stringify(decision.error));
      assert.ok(decision.data?.title);
      console.log(payload.kind, decision.data?.title);
    }
  }
  console.log(
    "OK: CEFR route progression, chapter rewards, FSRS vocabulary" +
      (process.argv.includes("--d3") ? ", live D3 text and image" : ""),
  );
} finally {
  await database`DELETE FROM "User" WHERE login=${login}`;
  await database.close();
}
