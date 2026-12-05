import { describe, expect, test } from "bun:test";
import { contextActions } from "./actions";

const base = "https://example.test/book/chapter";

describe("type-specific study actions", () => {
  test("an English phrase includes speech and copying, a formula only copying", () => {
    expect(contextActions({kind: "phrase", text: "  Could you join?  "}, base).map(x => [x.id, x.value]))
      .toEqual([["speak", "Could you join?"], ["copy", "Could you join?"]]);
    expect(contextActions({kind: "code", text: "could + subject + verb"}, base).map(x => x.id)).toEqual(["copy"]);
    expect(contextActions({kind: "selection", text: "   "}, base)).toEqual([]);
  });

  test("an illustration and a link resolve their own safe address", () => {
    const actions = contextActions({kind: "image", text: "Scene", url: "/chapters/scene.webp"}, base);
    expect(actions.map(x => x.value)).toEqual(["https://example.test/chapters/scene.webp", "https://example.test/chapters/scene.webp"]);
    expect(actions[0].label).toContain("иллюстрацию");
    expect(contextActions({kind: "link", text: "Link", url: "./two"}, base)[0].label).toContain("ссылку");
    for (const url of ["javascript:void(0)", "data:text/plain,foo", "https://name:password@example.test", "http://["]) {
      expect(contextActions({kind: "link", text: "", url}, base)).toEqual([]);
    }
  });
});
