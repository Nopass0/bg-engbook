import { mkdir, rename } from "node:fs/promises";
import { resolve } from "node:path";
const destination = resolve(import.meta.dir, "../models");
await mkdir(destination, { recursive: true });
const root =
  "https://huggingface.co/csukuangfj/kokoro-int8-multi-lang-v1_0/resolve/2a360693d79b88b49b88e29aec2b53577f41f206/";
const api = await fetch(
  "https://huggingface.co/api/models/csukuangfj/kokoro-int8-multi-lang-v1_0/tree/2a360693d79b88b49b88e29aec2b53577f41f206?recursive=true",
);
if (!api.ok) throw Error("Hugging Face: " + api.status);
const files = (await api.json()) as { type: string; path: string }[];
const paths = files.filter(
  (f) =>
    f.type === "file" &&
    (/^(tokens\.txt|voices\.bin|model\.int8\.onnx)$/.test(f.path) ||
      f.path.startsWith("espeak-ng-data/")),
);
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let entry = paths.pop(); entry; entry = paths.pop()) {
      const path = resolve(destination, "kokoro", entry.path);
      if (await Bun.file(path).exists()) continue;
      await mkdir(resolve(path, ".."), { recursive: true });
      const response = await fetch(root + entry.path);
      if (!response.ok) throw Error(entry.path + ": " + response.status);
      await Bun.write(path + ".part", response);
      await rename(path + ".part", path);
    }
  }),
);
console.log("Kokoro INT8: models/kokoro");
