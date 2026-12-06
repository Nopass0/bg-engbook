import { expect, test } from "bun:test";
import { chooseReply, startDialogue, undoReply, type Scenario } from "./model";
import { libraryScenario } from "./library-scenario";

test("library replies keep distinct due dates and support correcting a misunderstanding", () => {
  const s: Scenario = libraryScenario;
  const run = (...ids: string[]) => ids.reduce((x, id) => chooseReply(s, x, id), startDialogue(s));
  const changed = run("renew", "deadline");
  const alternative = run("renew", "room");
  const old = run("assume", "leave");
  expect(s.scenes[changed.current].line).toContain("Tuesday at six p.m.");
  expect(s.scenes[changed.current].outcome).toBe("resolved");
  expect(s.scenes[alternative.current].outcome).toBe("compromise");
  expect(s.scenes[old.current].line).toContain("due on Friday");
  expect(s.scenes[old.current].outcome).toBe("unresolved");
  expect(run("assume", "clarify", "deadline").current).toBe("renewed");
  expect(chooseReply(s, undoReply(changed), "room")).toEqual(alternative);
  for (const scene of Object.values(s.scenes)) {
    for (const reply of scene.replies ?? []) {
      expect(s.scenes[reply.next]).toBeDefined();
      expect(reply.note.length).toBeGreaterThan(10);
      expect(reply.consequence.length).toBeGreaterThan(10);
    }
  }
});
