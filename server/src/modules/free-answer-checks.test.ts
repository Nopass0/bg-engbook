import { expect, test } from "bun:test";
import { hasExtraToAfterDiscordModal } from "./free-answer-checks";

test("flags the taught extra to, including a later reply", () => {
  for (const answer of [
    "Could you to resend the link?",
    "Can you to unmute?",
    "Let’s to switch to text.",
    "Sorry.\nCould you to resend the link?",
  ]) expect(hasExtraToAfterDiscordModal(answer)).toBe(true);
});

test("does not grade examples, valid phrases, or unrelated constructions", () => {
  for (const answer of [
    "Could you resend the link?",
    "Let's switch to text.",
    "Can you go to the voice channel?",
    'The incorrect example is "Could you to resend it?"',
    'I said "Let\'s to switch to text" as an example.',
    "Are we still on for Friday?",
  ]) expect(hasExtraToAfterDiscordModal(answer)).toBe(false);
});
