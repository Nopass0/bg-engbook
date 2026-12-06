import { expect, test } from "bun:test";
import { chooseReply, startDialogue, undoReply, type Scenario } from "./model";
import { observatoryScenario } from "./observatory-scenario";

test("observatory choices produce three real endings and preserve the repair path", () => {
  const scenario: Scenario = observatoryScenario;
  const pass = (...replies: string[]) =>
    replies.reduce((state, reply) => chooseReply(scenario, state, reply), startDialogue(scenario));
  for (const [ids, outcome] of [
    [["exception", "torch"], "resolved"],
    [["exception", "indoors"], "compromise"],
    [["reversed", "later"], "unresolved"],
    [["reversed", "repair", "wait"], "unresolved"],
    [["reversed", "repair", "torch"], "resolved"],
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
