import { expect, test } from "bun:test";
import { rehearsalScenario as rehearsal } from "./rehearsal-scenario";
import { chooseReply as choose, startDialogue, undoReply } from "./model";

test("a rehearsal can recover after a confused reply and reach three distinct outcomes", () => {
  const start = startDialogue(rehearsal);
  const repair = choose(rehearsal, start, "wrong");
  expect(repair.current).toBe("repair");
  const intro = choose(rehearsal, repair, "correct");
  expect(intro.current).toBe("intro");
  expect(undoReply(intro)).toEqual(repair);
  expect(choose(rehearsal, start, "precise").current).toBe("intro");
  expect(choose(rehearsal, intro, "full").current).toBe("record");
  expect(choose(rehearsal, intro, "bars").current).toBe("loop");
  expect(choose(rehearsal, intro, "guess").current).toBe("defer");
  expect(choose(rehearsal, repair, "leave").current).toBe("defer");
});
