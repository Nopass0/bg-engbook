import { existsSync, watch } from "node:fs";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import EmbeddedPostgres from "embedded-postgres";
import { SQL } from "bun";

const local = resolve(import.meta.dir, "../.local");
await mkdir(local, { recursive: true });
const secretFile = Bun.file(resolve(local, "dev.env"));
if (!(await secretFile.exists()))
  await Bun.write(
    secretFile,
    "FAST_TOKEN=" +
      crypto.randomUUID() +
      crypto.randomUUID() +
      "\nPG_PASSWORD=" +
      crypto.randomUUID() +
      "\n",
  );
for (const line of (await secretFile.text()).trim().split("\n")) {
  const [key, value] = line.trim().split("=");
  process.env[key] ??= value;
}
const port = 55432,
  databaseDir = resolve(local, "postgres");
const url =
  "postgresql://engbook:" + process.env.PG_PASSWORD + "@127.0.0.1:" + port;
let ownsPostgres = false;
const pg = new EmbeddedPostgres({
  databaseDir,
  port,
  user: "engbook",
  password: process.env.PG_PASSWORD!,
  authMethod: "scram-sha-256",
  initdbFlags: ["--encoding=UTF8", "--locale=C"],
  postgresFlags: ["-h", "127.0.0.1"],
});
const connection = new SQL(url + "/postgres", { connectionTimeout: 2, max: 1 });
try {
  await connection`SELECT 1`;
} catch {
  if (!existsSync(resolve(databaseDir, "PG_VERSION"))) await pg.initialise();
  await pg.start();
  ownsPostgres = true;
} finally {
  await connection.close();
}
const control = new SQL(url + "/postgres", { max: 1 });
try {
  if (
    !(await control`SELECT 1 FROM pg_database WHERE datname = 'engbook'`).length
  )
    await control`CREATE DATABASE engbook WITH ENCODING 'UTF8' TEMPLATE template0 LC_COLLATE 'C' LC_CTYPE 'C'`;
} finally {
  await control.close();
}

const env = {
  ...process.env,
  DATABASE_URL: url + "/engbook",
  ENGBOOK_LOCAL_DEV: "1",
  NODE_ENV: "development",
};
let child: ReturnType<typeof Bun.spawn> | undefined;
const cwd = import.meta.dir;
const prisma = (...args: string[]) =>
  Bun.spawn(["bun", "x", "--no-install", "prisma", ...args], {
    cwd,
    env,
    stdout: "inherit",
    stderr: "inherit",
  }).exited;
let timer: ReturnType<typeof setTimeout>,
  running = false,
  queued = false,
  dbDirty = true,
  stopped = false;
async function stopServer() {
  if (!child) return;
  const previous = child;
  child = undefined;
  previous.kill();
  await previous.exited;
}

async function apply() {
  if (running) {
    queued = true;
    return;
  }
  running = true;
  try {
    const update = dbDirty;
    dbDirty = false;
    if (update) {
      if (await prisma("db", "push", "--skip-generate")) {
        console.error(
          "Изменения Prisma требуют исправления. Сервер будет обновлён при следующем изменении схемы.",
        );
        dbDirty = true;
        return;
      }
      // Windows keeps the loaded Prisma engine DLL locked until the server exits.
      await stopServer();
      if (stopped) return;
      if (await prisma("generate")) {
        dbDirty = true;
        console.error(
          "Prisma Client не сгенерирован. Исправьте ошибку и сохраните схему снова.",
        );
        return;
      }
    }
    if (stopped) return;
    await stopServer();
    if (stopped) return;
    child = Bun.spawn(["bun", "src/index.ts"], {
      cwd,
      env,
      stdout: "inherit",
      stderr: "inherit",
    });
  } finally {
    running = false;
    if (queued && !stopped) {
      queued = false;
      void apply();
    }
  }
}
function schedule(schema = false) {
  dbDirty ||= schema;
  clearTimeout(timer);
  timer = setTimeout(() => void apply(), 350);
}
const watchers = [
  watch(resolve(cwd, "prisma"), { recursive: true }, (_, name) => {
    if (!name || name.endsWith(".prisma")) schedule(true);
  }),
  watch(resolve(cwd, "src"), { recursive: true }, (_, name) => {
    if (!name || name.endsWith(".ts")) schedule();
  }),
  watch(resolve(cwd, "../shared"), { recursive: true }, () => schedule()),
];
for (const signal of ["SIGINT", "SIGTERM"] as const)
  process.once(signal, async () => {
    stopped = true;
    clearTimeout(timer);
    watchers.forEach((w) => w.close());
    await stopServer();
    if (ownsPostgres) await pg.stop();
  });
await apply();
