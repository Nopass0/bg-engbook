import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import grammar from "../../shared/grammar.json";

const target = resolve(import.meta.dir, "../public/diagrams");
const accent = "#ffaf77",
  muted = "#bdb0a1",
  line = "#665246",
  panel = "#211e20",
  ink = "#f7eee7";
const fonts = 'font-family="Arial, sans-serif"';
const escape = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
function text(
  value: string,
  x: number,
  y: number,
  size: number,
  color = ink,
  extra = "",
) {
  return (
    '<text x="' +
    x +
    '" y="' +
    y +
    '" font-size="' +
    size +
    '" fill="' +
    color +
    '" ' +
    fonts +
    " " +
    extra +
    ">" +
    escape(value) +
    "</text>"
  );
}
function frame(title: string, label: string, content: string) {
  return Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="720" height="240" viewBox="0 0 720 240"><rect width="720" height="240" rx="26" fill="' +
      panel +
      '"/><rect x="1" y="1" width="718" height="238" rx="25" fill="none" stroke="' +
      line +
      '"/>' +
      text(label, 32, 38, 14, accent, 'font-weight="bold" letter-spacing="2"') +
      text(title, 32, 73, 31, ink, 'font-weight="bold"') +
      content +
      "</svg>",
  );
}
const station = [100, 360, 620];
const words = ["Past", "Present", "Future"];
function timelines(id: string, data: (typeof grammar)[keyof typeof grammar]) {
  const period = id.startsWith("past")
    ? 0
    : id.startsWith("future") || id === "going-to"
      ? 2
      : 1;
  const point = station[period];
  const start = id.includes("perfect")
    ? Math.max(38, point - 190)
    : id.endsWith("continuous")
      ? Math.max(38, point - 64)
      : point;
  const end =
    id.endsWith("continuous") && !id.includes("perfect")
      ? Math.min(676, point + 77)
      : point;
  return [0, 0.22, 0.46, 0.65, 0.84, 1, 1, 1].map((phase, i) => {
    const cursor = start + (end - start) * phase;
    const bar =
      start !== end
        ? '<path d="M ' +
          start +
          " 146 H " +
          cursor +
          '" stroke="' +
          accent +
          '" stroke-width="10" stroke-linecap="round" opacity=".78"/>'
        : "";
    const tick = station
      .map(
        (x, n) =>
          '<circle cx="' +
          x +
          '" cy="146" r="5" fill="' +
          (n === period ? accent : line) +
          '"/>' +
          text(
            words[n],
            x,
            191,
            17,
            n === period ? accent : muted,
            'text-anchor="middle"',
          ),
      )
      .join("");
    const mark =
      '<circle cx="' +
      cursor +
      '" cy="146" r="' +
      (8 + Math.min(i, 4)) +
      '" fill="' +
      accent +
      '" stroke="' +
      panel +
      '" stroke-width="3"/><circle cx="' +
      point +
      '" cy="146" r="19" fill="none" stroke="' +
      accent +
      '" stroke-dasharray="2 4"/>';
    return frame(
      data.title,
      "TIME REFERENCE",
      '<path d="M 40 146 H 680" stroke="' +
        line +
        '" stroke-width="3"/>' +
        tick +
        bar +
        mark,
    );
  });
}
function structures(id: string, data: (typeof grammar)[keyof typeof grammar]) {
  const notes =
    id === "past-simple"
      ? [
          "He got a message.",
          "Did he get a message?",
          "He didn’t get a message.",
        ]
      : [data.example, data.question, data.negative];
  return notes.map((example, i) => {
    const spacing = notes
      .map(
        (_, n) =>
          '<rect x="' +
          (32 + n * 218) +
          '" y="101" rx="13" width="202" height="34" fill="' +
          (i === n ? "#4c362c" : "#30282a") +
          '"/>' +
          text(
            ["Statement", "Question", "Negative"][n],
            133 + n * 218,
            123,
            15,
            i === n ? accent : muted,
            'text-anchor="middle"',
          ),
      )
      .join("");
    const size = Math.min(32, Math.floor(1150 / example.length) + 5);
    return frame(
      data.title,
      "SENTENCE FORM",
      spacing +
        text(example, 32, 183, size, ink, 'font-weight="bold"') +
        text(data.formula, 32, 215, 15, accent),
    );
  });
}
await mkdir(target, { recursive: true });
for (const [id, data] of Object.entries(grammar)) {
  const animations = [
    [
      "timeline",
      timelines(id, data),
      [200, 140, 140, 140, 150, 320, 500, 1100],
    ],
    ["structure", structures(id, data), [1600, 1800, 1700]],
  ] as const;
  for (const [variant, frames, delay] of animations) {
    const name = resolve(target, id + "-" + variant);
    const rendered = await Promise.all(
      frames.map((svg) => sharp(svg).png().toBuffer()),
    );
    await sharp(rendered, { join: { animated: true } })
      .gif({ delay: [...delay], loop: 0, colors: 64 })
      .toFile(name + ".gif");
    await sharp(rendered[variant === "timeline" ? rendered.length - 1 : 1])
      .webp({ quality: 83 })
      .toFile(name + ".webp");
  }
}
console.log(
  "Сохранено " + Object.keys(grammar).length * 2 + " анимированных схем.",
);
