import { describe, expect, test } from "bun:test";
import publicMedia from "../../../shared/vocabulary-media.json";
import { dueLabel, dueWords, filterWords, isDue, normalizeTerm, wordMedia, type Word } from "./model";

const time = Date.UTC(2026, 0, 1);
const makeWord = (id: string, term: string, translation: string, offset = 0): Word => ({
  id, term, translation, due: new Date(time + offset),
});

describe("dictionary view model", () => {
  test("uses UTC-aware due boundaries and leaves the source queue unchanged", () => {
    const words = [
      makeWord("next", "next", "следующий", 1),
      makeWord("now", "now", "сейчас"),
      makeWord("past", "past", "прошлый", -1),
    ];
    expect(isDue(words[0], time)).toBe(false);
    expect(dueWords(words, time).map(({ id }) => id)).toEqual(["past", "now"]);
    expect(words.map(({ id }) => id)).toEqual(["next", "now", "past"]);
    expect(dueLabel(words[1].due, time)).toBe("К повторению");
    expect(dueLabel(new Date("invalid"), time)).toBe("Без даты");
  });

  test("finds English and Russian text without case, spacing or width sensitivity", () => {
    const words = [makeWord("one", "Voice Channel", "ГОЛОСОВОЙ канал")];
    expect(normalizeTerm(" ＶＯＩＣＥ　 Channel ")).toBe("voice channel");
    expect(filterWords(words, "all", "  голосовой ", time)).toEqual(words);
    expect(filterWords(words, "all", " ＶＯＩＣＥ　 Channel ", time)).toEqual(words);
    expect(filterWords(words, "all", "чат-бот", time)).toEqual([]);
  });

  test("each public atlas record points to real bundled art with alternative text", async () => {
    expect(Object.keys(publicMedia).length).toBeGreaterThan(0);
    for (const term of Object.keys(publicMedia)) {
      const media = wordMedia(term);
      expect(media?.image.alt, term).toBeTruthy();
      const asset = new URL("../../public" + media?.image.src, import.meta.url);
      expect(await Bun.file(asset).exists(), term).toBe(true);
    }
  });

  test("shows a genuine illustration only for terms in the public atlas", () => {
    const words = [makeWord("one", "VOICE CHANNEL", "голосовой канал", 1), makeWord("two", "custom term", "своё слово")];
    expect(wordMedia(words[0].term)?.image).toEqual({
      src: "/art/discord-chat/voice-channel.webp",
      alt: expect.any(String),
    });
    expect(wordMedia(words[1].term)).toBeUndefined();
    expect(filterWords(words, "illustrated", "", time)).toEqual([words[0]]);
    expect(filterWords(words, "due", "", time)).toEqual([words[1]]);
  });
});
