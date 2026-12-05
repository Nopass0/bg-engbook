import publicMedia from "../../../shared/vocabulary-media.json";
import type { words } from "../../lib/api";

export type Word = Awaited<ReturnType<typeof words>>[number];
export type Filter = "all" | "due" | "illustrated";
export const ratings = [
  ["Again", "Снова"],
  ["Hard", "Трудно"],
  ["Good", "Хорошо"],
  ["Easy", "Легко"],
] as const;
export type Rating = (typeof ratings)[number][0];

export type WordMedia = {
  image: { src: string; alt: string };
  example?: string;
};

export function normalizeTerm(term: string) {
  return term.normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();
}

function mediaRecord(value: unknown): WordMedia | undefined {
  if (!value || typeof value !== "object" || !("image" in value)) return;
  const image = value.image;
  if (!image || typeof image !== "object" || !("src" in image) || !("alt" in image)) return;
  const { src, alt } = image;
  if (
    typeof src !== "string" ||
    !/^\/art\/(?:[\w-]+\/)*[\w-]+\.(?:webp|png|jpe?g|svg)$/i.test(src) ||
    typeof alt !== "string" ||
    !alt.trim()
  ) return;
  const example = "example" in value && typeof value.example === "string" ? value.example.trim() : undefined;
  return { image: { src, alt: alt.trim() }, example };
}

const mediaByTerm = new Map<string, WordMedia>();
for (const [term, info] of Object.entries(publicMedia)) {
  const media = mediaRecord(info);
  if (media) mediaByTerm.set(normalizeTerm(term), media);
}

export function wordMedia(term: string) {
  return mediaByTerm.get(normalizeTerm(term));
}

export function isDue(word: Pick<Word, "due">, now: number) {
  const time = new Date(word.due).valueOf();
  return Number.isFinite(time) && time <= now;
}

export function filterWords<T extends Word>(words: readonly T[], filter: Filter, search: string, now: number): T[] {
  const needle = normalizeTerm(search);
  return words.filter((word) => {
    if (filter === "due" && !isDue(word, now)) return false;
    if (filter === "illustrated" && !wordMedia(word.term)) return false;
    return !needle || normalizeTerm(word.term).includes(needle) || normalizeTerm(word.translation).includes(needle);
  });
}

export function dueWords<T extends Word>(words: readonly T[], now: number): T[] {
  return words.filter((word) => isDue(word, now)).sort((a, b) => +new Date(a.due) - +new Date(b.due));
}

export function dueLabel(due: Word["due"], now: number) {
  if (isDue({ due }, now)) return "К повторению";
  const date = new Date(due);
  if (!Number.isFinite(date.valueOf())) return "Без даты";
  return `Повторение ${new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "short", year: "numeric" }).format(date)}`;
}
