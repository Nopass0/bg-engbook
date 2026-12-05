import assert from "node:assert/strict";
import { treaty } from "@elysiajs/eden";
import type { App } from "@/app";
import grammar from "../shared/grammar.json";
import media from "../shared/vocabulary-media.json";

const origin = new URL(process.env.ENGBOOK_TEST_ORIGIN ?? "http://127.0.0.1:3000");
assert.equal(origin.hostname, "127.0.0.1", "Run only with an isolated loopback test stack");
assert.equal(process.env.ENGBOOK_DISPOSABLE_TEST_DB, "1", "Use a disposable database");
const anon = treaty<App>(origin.href.replace(/\/$/, "") + "/backend");
const registered = await anon.auth.register.post({
  login: "hotel_" + crypto.randomUUID().slice(0, 8),
  password: crypto.randomUUID(),
});
assert.equal(registered.status, 200);
assert.ok(registered.data?.token);
const api = treaty<App>(origin.href.replace(/\/$/, "") + "/backend", {
  headers: { authorization: "Bearer " + registered.data.token },
});
const lesson = api.chapters({ id: "hotel-late-arrival" });
const before = (await api.progress.get()).data;
assert.ok(before);
const { status, data } = await lesson.get();
assert.equal(status, 200);
assert.equal(data?.premium, false);
assert.equal(data?.questions.length, 5);
assert.ok(data?.questions.every((q) => !("answer" in q)));
assert.equal(data.notes?.vocabulary.length, 6);
for (const word of data.notes?.vocabulary ?? []) {
  const card = media[word.term.toLowerCase() as keyof typeof media];
  assert.ok(card?.image.alt && card.example);
  const r = await fetch(new URL(card.image.src, origin));
  assert.equal(r.status, 200);
  assert.match(r.headers.get("content-type") ?? "", /^image\/webp/);
  assert.ok((await r.arrayBuffer()).byteLength > 128);
}
assert.equal((await api.words.post({ term: "front desk", translation: "Мой вариант" })).status, 200);
const existing = (await api.words.get()).data?.find((row) => row.term === "front desk");
assert.ok(existing);
const answers = grammar["hotel-late-arrival"].questions.map((q) => q.answer);
const wrong = ["If I will arrive after midnight, can I still check in?", "at", "Room the hold you Could?", "wrong", "wrong"];
assert.equal((await lesson.attempt.post({ answers: wrong })).data?.score, 0);
assert.equal((await api.me.get()).data?.xp, 0);
const graded = await lesson.attempt.post({ answers });
assert.equal(graded.status, 200);
assert.equal(graded.data?.score, 5);
assert.deepEqual(graded.data?.reward, { xp: 30, words: 5 });
assert.deepEqual((await lesson.attempt.post({ answers })).data?.reward, { xp: 0, words: 0 });
const after = (await api.words.get()).data;
assert.equal(after?.length, 6);
assert.deepEqual(after?.find((row) => row.term === "front desk"), existing);
const progress = (await api.progress.get()).data;
assert.equal(progress?.level, before.level);
assert.equal(progress?.next?.id, before.next?.id);
assert.equal((await api.me.get()).data?.xp, 30);
console.log("PASS: hotel lesson, real server grading, six visuals, unchanged route, retained FSRS, XP once");
