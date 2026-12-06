import { expect, test } from "bun:test";
import { handoverScenario as h } from "./handover-scenario";

test("handover distinguishes ownership, consent from a second person, and no owner", () => {
  const start = h.scenes.start.replies;
  expect(start[0].next).toBe("assign");
  expect(start[1].next).toBe("clarify");
  expect(h.scenes.clarify.replies.map(option => option.next)).toEqual(["assign", "unassigned"]);
  expect(h.scenes.assign.replies.map(option => option.next)).toEqual(["owned", "backup", "unassigned"]);
  expect(h.scenes.owned.outcome).toBe("resolved");
  expect(h.scenes.backup.outcome).toBe("compromise");
  expect(h.scenes.unassigned.outcome).toBe("unresolved");
  expect(h.scenes.owned.line).toContain("before seven");
  expect(h.scenes.backup.line).toContain("half past six");
});
