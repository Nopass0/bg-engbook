import { treaty } from "@elysiajs/eden";
import type { App } from "@/app";
import assert from "node:assert/strict";
import { authenticator } from "otplib";
import { SQL } from "bun";

const root = process.env.SMOKE_URL ?? "http://127.0.0.1:3000/backend";
const anon = treaty<App>(root);
const login = "smoke_" + crypto.randomUUID().slice(0, 8);
const password = crypto.randomUUID();
const secret = (
  await Bun.file(new URL("../.local/dev.env", import.meta.url)).text()
)
  .match(/^PG_PASSWORD=(.+)$/m)?.[1]
  .trim();
const sql = new SQL(
  "postgresql://engbook:" + secret + "@127.0.0.1:55432/engbook",
);
try {
  const registered = await anon.auth.register.post({ login, password });
  assert.equal(registered.status, 200, JSON.stringify(registered.error));
  const token = registered.data!.token;
  const client = treaty<App>(root, {
    headers: { authorization: "Bearer " + token },
  });
  assert.equal((await client.me.get()).data?.login, login);
  assert.equal((await client.admin.overview.get()).status, 403);
  await sql`UPDATE "User" SET role='ADMIN' WHERE login=${login}`;
  assert.equal((await client.admin.overview.get()).status, 200);
  assert.equal(
    (await client.chapters({ id: "future-perfect-continuous" }).get()).status,
    403,
  );
  assert.equal(
    (await client.me.subscription.put({ enabled: true })).data?.isSubscriber,
    true,
  );
  assert.equal(
    (await client.chapters({ id: "future-perfect-continuous" }).get()).status,
    200,
  );
  assert.equal(
    (await client.me.subscription.put({ enabled: false })).data?.isSubscriber,
    false,
  );
  assert.equal((await client.me.get()).data?.subscriptions.length, 1);
  assert.equal(
    (
      await client.chapters({ id: "present-simple" }).attempt.post({
        answers: [
          "drink",
          "do/does + V",
          "I work here",
          "She works.|Does she work?|She doesn’t work.",
        ],
      })
    ).data?.score,
    4,
  );
  assert.equal((await client.me.get()).data?.xp, 30);
  const storedWord = await client.words.post({
    term: "book",
    translation: "книга 📘",
  });
  assert.equal(storedWord.status, 200, JSON.stringify(storedWord.error));
  const vocabulary = (await client.words.get()).data ?? [];
  assert.ok(vocabulary.some((word) => word.term === "every other day"));
  const word = vocabulary.find((card) => card.term === "book");
  assert.equal(word?.translation, "книга 📘");
  assert.equal(
    (await client.words({ id: word!.id }).review.post({ rating: "Good" }))
      .status,
    200,
  );
  assert.ok((await anon.auth.login.post({ login, password })).data?.token);
  assert.match(
    (await client.me.totp.setup.post({ password })).data?.qr ?? "",
    /^data:image\/png;base64,/,
  );
  const [pending] =
    await sql`SELECT "pendingTotp" FROM "User" WHERE login=${login}`;
  const code = authenticator.generate(pending.pendingTotp);
  assert.equal((await client.me.totp.confirm.post({ code })).status, 200);
  assert.equal((await anon.auth.login.post({ login, password })).status, 401);
  assert.ok(
    (await anon.auth.login.post({ login, password, code })).data?.token,
  );
  if (process.argv.includes("--audio") || process.argv.includes("--database")) {
    const speak = (fresh = false) =>
      fetch(root + "/speech", {
        method: "POST",
        headers: {
          authorization: "Bearer " + token,
          "content-type": "application/json",
        },
        body: JSON.stringify({ text: "The last train leaves soon.", fresh }),
      });
    const database = process.argv.includes("--database");
    for (const fresh of database ? [false] : [true, false]) {
      const audio = await speak(fresh);
      assert.equal(
        audio.status,
        200,
        await audio
          .clone()
          .text()
          .then((text) => text.slice(0, 150)),
      );
      assert.equal(
        audio.headers.get("x-audio-cache"),
        database ? "database" : fresh ? "generated" : "memory",
      );
      assert.equal(
        new TextDecoder().decode((await audio.arrayBuffer()).slice(0, 4)),
        "RIFF",
      );
    }
  }
  assert.equal((await client.me.logout.post()).status, 200);
  assert.equal((await client.me.get()).status, 401);
  console.log(
    "OK: Eden, auth, TOTP, admin, premium, quizzes, Unicode, FSRS" +
      (process.argv.includes("--audio")
        ? ", WAV and cache"
        : process.argv.includes("--database")
          ? ", PostgreSQL WAV fallback"
          : ""),
  );
} finally {
  await sql`DELETE FROM "User" WHERE login=${login}`;
  await sql.close();
}
