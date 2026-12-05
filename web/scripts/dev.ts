import { watch } from "node:fs";
const cwd = resolve(import.meta.dir, "..");
import { resolve } from "node:path";
const generate = () =>
  Bun.spawn(["bun", "scripts/chapters.ts"], {
    cwd,
    stdout: "inherit",
    stderr: "inherit",
  }).exited;
if (await generate()) process.exit(1);
let timer: ReturnType<typeof setTimeout> | undefined;
const watcher = watch(resolve(cwd, "chapters"), { recursive: true }, () => {
  clearTimeout(timer);
  timer = setTimeout(() => void generate(), 250);
});
const child = Bun.spawn(
  ["bun", "--bun", "next", "dev", "-H", "127.0.0.1", "-p", "3000"],
  { cwd, stdout: "inherit", stderr: "inherit" },
);
for (const signal of ["SIGINT", "SIGTERM"] as const)
  process.once(signal, () => child.kill());
const status = await child.exited;
watcher.close();
clearTimeout(timer);
process.exit(status);
