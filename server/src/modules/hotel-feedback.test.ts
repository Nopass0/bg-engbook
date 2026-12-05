import { expect, test } from "bun:test";
import { hotelFacts } from "./hotel-feedback";

test("recognizes three ways of giving the exercise time and the hotel reference", () => {
  for (const line of [
    "My booking reference is HN42. I expect to arrive around twelve twenty a.m.",
    "I have booking HN42. I'll get there about 00:20.",
    "My reservation is HN-42. I should be there around twenty past midnight.",
    "Reference HN42. We’ll reach the hotel at 12:20 AM.",
  ]) expect(hotelFacts(line)).toEqual({ booking: true, arrival: true, ifWill: false });
});
test("does not infer positive evidence from noon, negation or a wrong reference", () => {
  expect(hotelFacts("My booking is HN43. I'll arrive at noon.")).toEqual({ booking: false, arrival: false, ifWill: false });
  expect(hotelFacts("My booking is not HN42. I won't arrive at 00:20.")).toEqual({ booking: false, arrival: false, ifWill: false });
  expect(hotelFacts("Booking HN42. I'll be there before 00:20.").arrival).toBe(false);
  expect(hotelFacts("I expect to arrive at twelve twenty p.m.").arrival).toBe(false);
});
test("checks if I will arrive only in the conditional form taught", () => {
  expect(hotelFacts("My booking is HN42. If I will arrive after midnight, can I still check in?").ifWill).toBe(true);
  expect(hotelFacts("Can you tell me if I will be able to get in?").ifWill).toBe(false);
  expect(hotelFacts("I will arrive at 00:20. If I arrive then, can I still check in?").ifWill).toBe(false);
});
