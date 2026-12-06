import { expect, test } from "bun:test";
import { chooseReply, startDialogue, undoReply } from "./model";
import { repairScenario } from "./repair-scenario";

test("repair intake may authorize diagnosis, postpone or leave without an appointment", () => {
  const start = startDialogue(repairScenario);
  const go = (state: typeof start, choice: string) => chooseReply(repairScenario, state, choice);
  const guess = go(start, "guess");
  expect(go(guess, "leave").current).toBe("undecided");
  const checks = go(guess, "correct");
  expect(go(start, "observable").current).toBe(checks.current);
  expect(go(go(checks, "timeline"), "next-week").current).toBe("appointment");
  const offer = go(checks, "attempt");
  expect(go(offer, "estimate").current).toBe("confirmed");
  expect(go(offer, "booking").current).toBe("appointment");
  expect(undoReply(go(offer, "estimate"))).toEqual(offer);
});
