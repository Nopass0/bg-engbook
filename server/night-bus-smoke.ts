import assert from "node:assert/strict";
import { treaty } from "@elysiajs/eden";
import type { App } from "@/app";
import grammar from "../shared/grammar.json";
import media from "../shared/vocabulary-media.json";

const where = new URL(process.env.ENGBOOK_TEST_ORIGIN ?? "http://127.0.0.1:3000");
assert.equal(where.hostname, "127.0.0.1");
assert.equal(process.env.ENGBOOK_DISPOSABLE_TEST_DB, "1");
const base = where.origin + "/backend";
const registered = await treaty<App>(base).auth.register.post({
  login: "bus_" + crypto.randomUUID().slice(0, 8), password: crypto.randomUUID(),
});
assert.equal(registered.status, 200);
assert.ok(registered.data?.token);
const api = treaty<App>(base,{headers:{authorization:"Bearer "+registered.data.token}});
const chapter = api.chapters({id:"night-bus"});
const initial = (await api.progress.get()).data;
assert.ok(initial);
const get = await chapter.get();
assert.equal(get.status, 200);
assert.ok(get.data && !get.data.premium);
assert.equal(get.data.notes?.vocabulary.length,6);
assert.ok(get.data.questions.every(q=>!("answer" in q)));
for(const {term} of get.data.notes?.vocabulary ?? []){
  const m=media[term.toLowerCase() as keyof typeof media];
  assert.ok(m?.image.alt && m.example);
  const res=await fetch(new URL(m.image.src,where));
  assert.equal(res.status,200);
  assert.match(res.headers.get("content-type") ?? "",/^image\/webp/);
  assert.ok((await res.arrayBuffer()).byteLength>128);
}
assert.equal((await api.words.post({term:"get off",translation:"моя пометка"})).status,200);
const original=(await api.words.get()).data?.find(w=>w.term==="get off");
assert.ok(original);
const correct=grammar["night-bus"].questions.map(q=>q.answer);
const rejected=await chapter.attempt.post({answers:["Wrong.","wait","Wrong.","Wrong.","Wrong."]});
assert.equal(rejected.data?.score,0);
assert.deepEqual(rejected.data?.reward,{xp:0,words:0});
const accepted=await chapter.attempt.post({answers:correct});
assert.equal(accepted.data?.score,5);
assert.deepEqual(accepted.data?.reward,{xp:30,words:5});
assert.deepEqual((await chapter.attempt.post({answers:correct})).data?.reward,{xp:0,words:0});
const words=(await api.words.get()).data;
assert.equal(words?.length,6);
assert.deepEqual(words?.find(w=>w.term==="get off"),original);
assert.equal((await api.me.get()).data?.xp,30);
const ending=(await api.progress.get()).data;
assert.equal(ending?.level,initial.level);
assert.equal(ending?.next?.id,initial.next?.id);
console.log("ENGBOOK_NIGHT_BUS_API_PASS: private grades, six images, existing FSRS, XP once, stable course");
