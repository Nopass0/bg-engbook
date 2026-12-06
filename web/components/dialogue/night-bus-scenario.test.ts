import { expect, test } from "bun:test";
import { chooseReply, startDialogue, undoReply } from "./model";
import { nightBusScenario as scenario } from "./night-bus-scenario";

test("night transit offers direct, changing buses, and unresolved outcomes", () => {
  const start = startDialogue(scenario);
  const advance = (state: typeof start, reply: string) => chooseReply(scenario, state, reply);
  const north = advance(start, "destination");
  expect(advance(north, "off").current).toBe("direct");
  expect(advance(north, "repeat").current).toBe("stuck");
  expect(advance(advance(start, "direction"), "change").current).toBe("change-at-library");
  expect(advance(start, "wait").current).toBe("stuck");
  expect(undoReply(advance(north, "off"))).toEqual(north);
});
