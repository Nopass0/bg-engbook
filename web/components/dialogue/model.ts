/** A reply moves the conversation to a new situation and explains its effect. */
export type Reply = {
  readonly id: string;
  readonly line: string;
  readonly next: string;
  readonly consequence: string;
  readonly note: string;
};
export type Turn = {
  readonly speaker: string;
  readonly line: string;
  readonly situation: string;
  readonly replies: readonly [Reply, Reply, ...Reply[]];
  readonly outcome?: never;
};
export type Ending = {
  readonly speaker: string;
  readonly line: string;
  readonly situation: string;
  readonly outcome: "resolved" | "compromise" | "unresolved";
  readonly replies?: never;
};
export type Scenario = {
  readonly id: string;
  readonly title: string;
  readonly level: string;
  readonly goal: string;
  readonly visual: "discord" | "cafe" | "hotel" | "repair" | "parcel" | "transit" | "handover" | "clinic" | "museum" | "rehearsal" | "observatory" | "playtest" | "library" | "studio" | "kitchen" | "photo" | "film" | "print" | "mural" | "ceramics" | "tools" | "lantern" | "wardrobe" | "radio" | "monitor" | "recycling" | "records" | "plants" | "lan" | "trail-camera" | "parts-counter" | "ice-rink" | "gallery-opening";
  readonly start: string;
  readonly scenes: Readonly<Record<string, Turn | Ending>>;
};
type Move = { readonly origin: string; readonly reply: Reply };
type Play = { readonly current: string; readonly history: readonly Move[] };

export function startDialogue(scenario: Scenario): Play {
  return { current: scenario.start, history: [] };
}

export function chooseReply(scenario: Scenario, play: Play, replyId: string): Play {
  const reply = scenario.scenes[play.current]?.replies?.find((choice) => choice.id === replyId);
  if (!reply || !Object.hasOwn(scenario.scenes, reply.next)) return play;
  return { current: reply.next, history: [...play.history, { origin: play.current, reply }] };
}

export function undoReply(play: Play): Play {
  const last = play.history.at(-1);
  if (!last) return play;
  return { current: last.origin, history: play.history.slice(0, -1) };
}
