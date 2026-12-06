/** Full grading and dictionary contract, only on a disposable loopback service. */
import assert from "node:assert/strict";
import { treaty } from "@elysiajs/eden";
import type { App } from "@/app";
import grammar from "../shared/grammar.json";
import notes from "../shared/lesson-notes.json";
import media from "../shared/vocabulary-media.json";

const host = new URL(process.env.ENGBOOK_TEST_ORIGIN ?? "http://127.0.0.1:3000");
assert.equal(host.protocol, "http:");
assert.equal(host.hostname, "127.0.0.1");
assert.equal(process.env.ENGBOOK_DISPOSABLE_TEST_DB, "1");
const endpoint = host.origin + "/backend";
const register = await treaty<App>(endpoint).auth.register.post({
  login: "repair_" + crypto.randomUUID().slice(0,8), password: crypto.randomUUID(),
});
assert.equal(register.status, 200);
assert.ok(register.data?.token);
const api = treaty<App>(endpoint, { headers: { authorization: "Bearer " + register.data.token } });
const chapter = api.chapters({ id: "repair-counter" });
const before = (await api.progress.get()).data;
assert.ok(before);
const page = await chapter.get();
assert.equal(page.status, 200);
assert.equal(page.data?.premium, false);
assert.ok(page.data?.questions.every((q) => !("answer" in q)));
assert.equal(page.data?.notes?.vocabulary.length, 6);
assert.equal(page.data?.notes?.patterns.length, 3);
const authored = notes["repair-counter"];
const images = [...authored.patterns, ...authored.vocabulary].map((item) => item.image);
assert.equal(new Set(images.map((image) => image.src)).size, 9);
for (const { term, image } of authored.vocabulary) {
  assert.deepEqual(media[term as keyof typeof media].image, image);
}
for (const image of images) {
  const response = await fetch(new URL(image.src, host));
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^image\/webp/);
  assert.ok(image.alt && (await response.arrayBuffer()).byteLength > 128);
}
assert.equal((await api.words.post({ term: "charger", translation: "мой перевод" })).status, 200);
const existing = (await api.words.get()).data?.find((v) => v.term === "charger");
assert.ok(existing);
const answers = grammar["repair-counter"].questions.map((q) => q.answer);
const wrong = await chapter.attempt.post({ answers: answers.map(() => "wrong") });
assert.equal(wrong.data?.score, 0);
assert.deepEqual(wrong.data?.reward, { xp: 0, words: 0 });
const good = await chapter.attempt.post({ answers });
assert.equal(good.data?.score, answers.length);
assert.deepEqual(good.data?.reward, { xp: 30, words: 5 });
assert.deepEqual((await chapter.attempt.post({ answers })).data?.reward, { xp: 0, words: 0 });
const after = (await api.progress.get()).data;
assert.equal(after?.level, before.level);
assert.equal(after?.next?.id, before.next?.id);
const words = (await api.words.get()).data;
assert.equal(words?.length, 6);
assert.deepEqual(words?.find((v) => v.term === "charger"), existing);
assert.equal((await api.me.get()).data?.xp, 30);
console.log("REPAIR_API_EXACT_PASS");
