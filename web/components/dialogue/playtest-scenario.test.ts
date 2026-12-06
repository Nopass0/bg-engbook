import { expect, test } from "bun:test";
import { chooseReply, startDialogue, undoReply, type Scenario } from "./model";
import { playtestScenario } from "./playtest-scenario";

test("playtest choices produce three real endings and preserve the repair path", () => {
  const scenario: Scenario = playtestScenario;
  const pass = (...replies: string[]) =>
    replies.reduce((state, reply) => chooseReply(scenario, state, reply), startDialogue(scenario));
  for (const [ids, outcome] of [
    [["result", "retest"], "resolved"],
    [["result", "defer"], "compromise"],
    [["guess", "vague"], "unresolved"],
    [["guess", "precise", "bundle"], "unresolved"],
    [["guess", "precise", "retest"], "resolved"],
  ] as const) {
    const state = pass(...ids);
    expect(scenario.scenes[state.current].outcome).toBe(outcome);
    expect(state.history).toHaveLength(ids.length);
    expect(undoReply(state).history).toHaveLength(ids.length - 1);
  }
  for (const scene of Object.values(scenario.scenes)) {
    for (const reply of scene.replies ?? []) {
      expect(scenario.scenes[reply.next]).toBeDefined();
      expect(reply.note.length).toBeGreaterThan(10);
      expect(reply.consequence.length).toBeGreaterThan(10);
    }
  }
});
