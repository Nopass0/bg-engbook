import { mkdir, rename, stat } from "node:fs/promises";
import { resolve, dirname } from "node:path";

const args = new Set(process.argv.slice(2));
const model = args.has("--mini") ? "d3-mini" : "d3-edge";
const repo = "vllm-sr/" + model;
const workspace = resolve(import.meta.dir, "..");
const target = resolve(workspace, "models", model);
const metadata = await fetch("https://huggingface.co/api/models/" + repo);
if (!metadata.ok) throw Error("Hugging Face " + metadata.status);
const { sha } = (await metadata.json()) as { sha: string };
const listing = await fetch(
  "https://huggingface.co/api/models/" + repo + "/tree/" + sha,
);
if (!listing.ok) throw Error("Hugging Face tree " + listing.status);
const entries = (
  (await listing.json()) as {
    type: string;
    path: string;
    size: number;
    lfs?: { oid: string };
  }[]
).filter(
  (entry) =>
    entry.type === "file" &&
    !entry.path.includes("/") &&
    /\.(json|txt|jinja|safetensors|py)$|^(LICENSE|NOTICE)$/.test(entry.path),
);
await mkdir(target, { recursive: true });
await Promise.all(
  entries.map(async (entry) => {
    const path = resolve(target, entry.path);
    if ((await stat(path).catch(() => null))?.size === entry.size) return;
    const response = await fetch(
      "https://huggingface.co/" +
        repo +
        "/resolve/" +
        sha +
        "/" +
        entry.path +
        "?download=true",
    );
    if (!response.ok || !response.body)
      throw Error(entry.path + ": " + response.status);
    await mkdir(dirname(path), { recursive: true });
    const temporary = path + ".part";
    const writer = Bun.file(temporary).writer();
    const hash = entry.lfs ? new Bun.CryptoHasher("sha256") : null;
    let count = 0,
      checkpoint = 0;
    try {
      for await (const chunk of response.body) {
        hash?.update(chunk);
        writer.write(chunk);
        count += chunk.byteLength;
        if (count - checkpoint >= 128 * 1024 * 1024) {
          checkpoint = count;
          await writer.flush();
          console.log(entry.path, Math.round((100 * count) / entry.size) + "%");
        }
      }
    } finally {
      await writer.end();
    }
    if (count !== entry.size || hash?.digest("hex") !== entry.lfs?.oid)
      throw Error("Проверка файла не прошла: " + entry.path);
    await rename(temporary, path);
  }),
);
await Bun.write(resolve(target, ".ready"), sha + "\n");
console.log(repo + " · " + sha);
if (args.has("--download-only")) process.exit(0);
const platform =
  process.platform === "win32" ? "Scripts/python.exe" : "bin/python";
const interpreter =
  process.env.ENGBOOK_D3_PYTHON ??
  resolve(workspace, ".local/d3/venv", platform);
if (!(await Bun.file(interpreter).exists()))
  throw Error("Подготовьте окружение D3 из инструкции в README.");
const processEnv = {
  ...process.env,
  HF_HUB_OFFLINE: "1",
  TRANSFORMERS_OFFLINE: "1",
  OMP_NUM_THREADS: "4",
};
const child = Bun.spawn(
  [
    interpreter,
    resolve(target, "d3_server.py"),
    "--model",
    target,
    "--name",
    repo,
    "--device",
    process.env.D3_DEVICE ?? "cpu",
    "--host",
    "127.0.0.1",
    "--port",
    "8899",
    "--batch-size",
    "2",
    "--no-warmup",
  ],
  { env: processEnv, stdout: "inherit", stderr: "inherit" },
);
for (const signal of ["SIGINT", "SIGTERM"] as const)
  process.once(signal, () => child.kill());
process.exit(await child.exited);
