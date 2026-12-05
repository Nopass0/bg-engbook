import assert from "node:assert/strict";
import { SQL } from "bun";
import { treaty } from "@elysiajs/eden";
import type { App } from "@/app";
import grammar from "../shared/grammar.json";
import vocabularyMedia from "../shared/vocabulary-media.json";

const origin = "http://127.0.0.1:3000";
const login = "discord_" + crypto.randomUUID().slice(0, 8);
const secret = (await Bun.file(new URL("../.local/dev.env", import.meta.url)).text())
  .match(/^PG_PASSWORD=(.+)$/m)?.[1]?.trim();
assert.ok(secret, "Run only against the isolated local development database");
const database = new SQL("postgresql://engbook:" + secret + "@127.0.0.1:55432/engbook");
const anon = treaty<App>(origin + "/backend");

try {
  const registration = await anon.auth.register.post({ login, password: crypto.randomUUID() });
  assert.equal(registration.status, 200);
  const api = treaty<App>(origin + "/backend", {
    headers: { authorization: "Bearer " + registration.data!.token },
  });
  const lesson = api.chapters({ id: "discord-chat" });
  const initialProgress = (await api.progress.get()).data;
  assert.ok(initialProgress);
  const content = await lesson.get();
  assert.equal(content.status, 200);
  assert.equal(content.data?.premium, false);
  assert.equal(content.data?.questions.length, 5);
  assert.ok(content.data?.questions.every((question) => !("answer" in question)));
  const list = content.data?.notes?.vocabulary ?? [];
  assert.equal(list.length, 6);
  for (const { term } of list) {
    const visual = vocabularyMedia[term.toLowerCase() as keyof typeof vocabularyMedia];
    assert.ok(visual?.image.alt && visual.example);
    const response = await fetch(origin + visual.image.src);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^image\/webp/);
    assert.ok((await response.arrayBuffer()).byteLength > 128);
  }

  // A saved personal translation and its schedule must outlive a lesson reward.
  assert.equal((await api.words.post({ term: "resend", translation: "мой перевод" })).status, 200);
  const existing = (await api.words.get()).data?.find((item) => item.term === "resend");
  assert.ok(existing);

  const wrong = Array<string>(5).fill("not this answer");
  const fail = (await lesson.attempt.post({ answers: wrong })).data;
  assert.equal(fail?.score, 0);
  assert.deepEqual(fail?.reward, { xp: 0, words: 0 });
  const answers = grammar["discord-chat"].questions.map((question) => question.answer);
  const success = (await lesson.attempt.post({ answers })).data;
  assert.equal(success?.score, answers.length);
  assert.deepEqual(success?.reward, { xp: 30, words: 5 });
  assert.deepEqual((await lesson.attempt.post({ answers })).data?.reward, { xp: 0, words: 0 });
  assert.equal((await api.me.get()).data?.xp, 30);
  const after = (await api.words.get()).data;
  assert.equal(after?.length, 6);
  assert.deepEqual(after?.find((item) => item.term === "resend"), existing);
  const feedback = await lesson.feedback.post({
    mode: "rule",
    answer: "Let's to switch to text. Could you to resend the link? Saturday at 18:00 UTC.",
  });
  assert.equal(feedback.status, 200);
  assert.equal(feedback.data?.verdict, "revise");
  assert.equal(feedback.data?.title, "Уберите лишнее to");
  assert.equal((await api.me.get()).data?.xp, 30);
  const progress = (await api.progress.get()).data;
  assert.equal(progress?.level, initialProgress.level);
  assert.equal(progress?.next?.id, initialProgress.next?.id);
  console.log("OK: Discord free optional lesson, 6 WebP assets, server grading, XP once, FSRS vocabulary and route preserved");
} finally {
  await database`DELETE FROM "User" WHERE login=${login}`;
  await database.close();
}
