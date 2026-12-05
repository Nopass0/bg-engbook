/** Recognise clear evidence for this exercise's fictional reference and time.
 *
 * Unknown wording is not presumed wrong: the caller returns an uncertain
 * result with the rubric. The D3 evaluation checks the actual hotel request.
 */
export function hotelFacts(answer: string) {
  const submission = answer.normalize("NFKC").toLowerCase().replace(/[’‘]/g, "'").replace(/\b([ap])\s*\.\s*m\s*\.?/g, "$1m");
  const clauses = submission.split(/[!?;\n]|\.\s/);
  const booking = clauses.some((s) => /\bhn[ -]?42\b/.test(s) &&
    /\b(?:booking|reference|reservation|confirmation)\b/.test(s) &&
    !/\b(?:wrong|not|cancelled|canceled)\b/.test(s));
  const arrival = clauses.some((s) =>
    /\b(?:arriv\w*|get there|be (?:there|at (?:the )?hotel)|reach (?:the )?hotel)\b/.test(s) &&
    /\b(?:00[:.]20|12[:.]20\s*am|twelve twenty(?:\s+am)?|(?:twenty|20)\s+(?:past|(?:minutes?\s+)?after)\s+midnight)\b/.test(s) &&
    !/\b(?:not|won't|before|instead of|pm)\b/.test(s));
  // Scope this narrow diagnostic to the plain future-condition model taught here.
  const ifWill = /(?:^|[.!?;\n])\s*if\s+i\s+will\s+(?:arrive|get there|reach the hotel)\b/i.test(answer);
  return { booking, arrival, ifWill };
}
