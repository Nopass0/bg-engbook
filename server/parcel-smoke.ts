import assert from "node:assert/strict";
import { treaty } from "@elysiajs/eden";
import type { App } from "@/app";
import grammar from "../shared/grammar.json";
import media from "../shared/vocabulary-media.json";

const origin = new URL(process.env.ENGBOOK_TEST_ORIGIN ?? "http://127.0.0.1:3000");
assert.equal(origin.hostname, "127.0.0.1");
assert.equal(process.env.ENGBOOK_DISPOSABLE_TEST_DB, "1", "Run on a disposable local Postgres");
const url = origin.origin + "/backend";
const register = await treaty<App>(url).auth.register.post({
  login: "parcel_" + crypto.randomUUID().slice(0, 8), password: crypto.randomUUID(),
});
assert.equal(register.status, 200);
assert.ok(register.data?.token);
const api = treaty<App>(url,{headers:{authorization:"Bearer "+register.data.token}});
const chapter = api.chapters({id:"damaged-parcel"});
const before = (await api.progress.get()).data;
assert.ok(before);
const page = await chapter.get();
assert.equal(page.status,200);
assert.ok(page.data && !page.data.premium);
assert.equal(page.data.notes?.vocabulary.length,6);
assert.ok(page.data.questions.every(q=>!("answer" in q)));
for (const {term} of page.data.notes?.vocabulary ?? []) {
  const v=media[term.toLowerCase() as keyof typeof media];
  assert.ok(v?.image.alt && v.example);
  const response=await fetch(new URL(v.image.src,origin));
  assert.equal(response.status,200);
  assert.match(response.headers.get("content-type") ?? "",/^image\/webp/);
  assert.ok((await response.arrayBuffer()).byteLength > 128);
}
assert.equal((await api.words.post({term:"refund",translation:"мой перевод"})).status,200);
const old=(await api.words.get()).data?.find(x=>x.term==="refund");
assert.ok(old);
const answers=grammar["damaged-parcel"].questions.map(q=>q.answer);
const bad=await chapter.attempt.post({answers:["The parcel was arrived damaged.","was","invalid","invalid","The courier definitely broke it."]});
assert.deepEqual(bad.data?.reward,{xp:0,words:0});
assert.equal(bad.data?.score,0);
const good=await chapter.attempt.post({answers});
assert.equal(good.data?.score,5);
assert.deepEqual(good.data?.reward,{xp:30,words:5});
assert.deepEqual((await chapter.attempt.post({answers})).data?.reward,{xp:0,words:0});
const words=(await api.words.get()).data;
assert.equal(words?.length,6);
assert.deepEqual(words?.find(x=>x.term==="refund"),old);
assert.equal((await api.me.get()).data?.xp,30);
const after=(await api.progress.get()).data;
assert.equal(after?.level,before.level);
assert.equal(after?.next?.id,before.next?.id);
console.log("PASS: parcel API, exact grading, six WebPs, FSRS preserves prior word, XP once, route unchanged");
