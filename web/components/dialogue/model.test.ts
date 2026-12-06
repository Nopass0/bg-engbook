import { expect, test } from "bun:test";
import { chooseReply, startDialogue, undoReply, type Scenario } from "./model";
import { scenarios } from "./scenarios";

test("every authored reply has feedback and leads to a reachable bounded ending", () => {
  for (const scenario of Object.values(scenarios) as Scenario[]) {
    const visited = new Set<string>();
    const outcomes = new Set<string>();
    function visit(sceneId: string, ancestors: ReadonlySet<string>) {
      expect(ancestors.has(sceneId)).toBe(false);
      const scene = scenario.scenes[sceneId];
      expect(scene).toBeDefined();
      expect(scene.situation.trim().length).toBeGreaterThan(0);
      visited.add(sceneId);
      if (scene.outcome) {
        outcomes.add(scene.outcome);
        return;
      }
      expect(new Set(scene.replies.map((reply) => reply.id)).size).toBe(scene.replies.length);
      for (const reply of scene.replies) {
        expect(reply.note.trim().length).toBeGreaterThan(0);
        expect(reply.consequence.trim().length).toBeGreaterThan(0);
        visit(reply.next, new Set([...ancestors, sceneId]));
      }
    }
    visit(scenario.start, new Set());
    expect(visited).toEqual(new Set(Object.keys(scenario.scenes)));
    expect(outcomes).toEqual(new Set(["resolved", "compromise", "unresolved"]));
  }
});

test("Discord: ask the time zone or miss the raid; undo and restart preserve the other choice", () => {
  const scenario = scenarios["discord-raid"];
  const start = startDialogue(scenario);
  const mistaken = chooseReply(scenario, start, "assume");
  const lost = chooseReply(scenario, mistaken, "vague");
  expect(lost.current).toBe("lost");
  expect(chooseReply(scenario, lost, "zone")).toBe(lost);
  expect(undoReply(lost)).toEqual(mistaken);
  expect(undoReply(mistaken)).toEqual(start);
  expect(chooseReply(scenario, start, "missing")).toBe(start);
  expect(undoReply(start)).toBe(start);

  const clarified = chooseReply(scenario, start, "zone");
  const offeredRole = chooseReply(scenario, clarified, "confirm");
  const agreed = chooseReply(scenario, offeredRole, "tank");
  expect(agreed.current).toBe("ready");
  expect(agreed.history.map(({ reply }) => reply.id)).toEqual(["zone", "confirm", "tank"]);
  expect(startDialogue(scenario)).toEqual(start);
});

test("Cafe: recover after a rough start and decide which replacement to accept", () => {
  const scenario = scenarios["cafe-oat"];
  const start = startDialogue(scenario);
  const abrupt = chooseReply(scenario, start, "demand");
  expect(chooseReply(scenario, abrupt, "withdraw").current).toBe("no-change");
  const repaired = chooseReply(scenario, abrupt, "recap");
  expect(chooseReply(scenario, repaired, "soy").current).toBe("new-latte");
  expect(chooseReply(scenario, repaired, "black").current).toBe("new-coffee");
});

test("Hotel: clarify the entrance, or leave the booking unconfirmed", () => {
  const scenario = scenarios["hotel-after-midnight"];
  const start = startDialogue(scenario);
  const uncertain = chooseReply(scenario, start, "vague");
  expect(chooseReply(scenario, uncertain, "leave").current).toBe("unresolved");
  const closed = chooseReply(scenario, uncertain, "recover");
  expect(chooseReply(scenario, start, "clear").current).toBe(closed.current);
  expect(chooseReply(scenario, closed, "assume").current).toBe("compromise");
  const entry = chooseReply(scenario, closed, "ask");
  const resolved = chooseReply(scenario, entry, "readback");
  expect(resolved.current).toBe("resolved");
  expect(undoReply(resolved)).toEqual(entry);
});

test("Parcel: the next step differs for replacement, refund and an unresolved return", () => {
  const p = scenarios["parcel-support"];
  const start = startDialogue(p);
  const options = chooseReply(p, start, "describe");
  const label = chooseReply(p, options, "replace");
  expect(chooseReply(p, label, "confirm").current).toBe("replaced");
  expect(chooseReply(p, label, "misread").current).toBe("unresolved");
  expect(chooseReply(p, options, "refund").current).toBe("refunded");
  const clarification = chooseReply(p, start, "blame");
  expect(chooseReply(p, clarification, "repair").current).toBe(options.current);
  expect(undoReply(label)).toEqual(options);
});
