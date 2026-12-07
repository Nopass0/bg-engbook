import { expect, test } from "bun:test";
import { chooseReply, startDialogue, undoReply } from "./model";
import { recyclingDropoffScenario as s } from "./recycling-dropoff-scenario";

test("recycling drop-off: distinct outcomes, exact undo, and every transition is reachable", () => {
  const outcomes = new Set<string>();
  const reached = new Set<string>();
  const visit = (p: ReturnType<typeof startDialogue>) => {
    const turn = s.scenes[p.current as keyof typeof s.scenes];
    expect(turn).toBeDefined();
    if (reached.has(p.current)) return;
    reached.add(p.current);
    if ("outcome" in turn) { outcomes.add(turn.outcome); return; }
    for (const r of turn.replies) {
      expect(r.note.length).toBeGreaterThan(18);
      expect(r.consequence.length).toBeGreaterThan(18);
      const next = chooseReply(s,p,r.id);
      expect(next.current).toBe(r.next);
      expect(undoReply(next)).toEqual(p);
      visit(next);
    }
  };
  visit(startDialogue(s));
  expect([...outcomes].sort()).toEqual(["compromise","resolved","unresolved"]);
  expect([...reached].sort()).toEqual(Object.keys(s.scenes).sort());
  expect(chooseReply(s,startDialogue(s),"bad")).toEqual(startDialogue(s));
});
