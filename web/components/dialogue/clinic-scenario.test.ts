import { expect, test } from "bun:test";
import { clinicScenario as clinic } from "./clinic-scenario";
import { chooseReply as choose, startDialogue, undoReply } from "./model";

test("Clinic retains Tuesday unless Thursday was explicitly agreed", () => {
  const start = startDialogue(clinic);
  const unclear = choose(clinic, start, "unclear");
  expect(choose(clinic, unclear, "stop").current).toBe("unchanged");
  const offer = choose(clinic, unclear, "correct");
  expect(offer.current).toBe("offer");
  expect(choose(clinic, start, "move").current).toBe(offer.current);
  expect(choose(clinic, offer, "list").current).toBe("waiting");
  expect(choose(clinic, offer, "later").current).toBe("unchanged");
  const confirmed = choose(clinic, offer, "yes");
  expect(confirmed.current).toBe("readback");
  expect(undoReply(confirmed)).toEqual(offer);
  expect(choose(clinic, confirmed, "mistake").current).toBe("corrected");
  expect(choose(clinic, confirmed, "repeat").current).toBe("booked");
});
