import { expect, test } from "bun:test";
import { museumScenario as museum } from "./museum-scenario";
import { chooseReply as choose, startDialogue, undoReply } from "./model";

test("the museum audio guide preserves attribution and reaches three distinct outcomes", () => {
  const start = startDialogue(museum);
  const correction = choose(museum, start, "invent");
  expect(correction.current).toBe("correct");
  expect(choose(museum, correction, "insist").current).toBe("hold");
  const updated = choose(museum, correction, "repair");
  expect(updated.current).toBe("donor");
  expect(undoReply(updated)).toEqual(correction);
  const accurate = choose(museum, start, "attribute");
  expect(accurate.current).toBe("donor");
  expect(choose(museum, accurate, "version").current).toBe("record");
  expect(choose(museum, accurate, "omit").current).toBe("short");
  expect(choose(museum, accurate, "overstate").current).toBe("hold");
  expect(choose(museum, start, "version")).toBe(start);
});
