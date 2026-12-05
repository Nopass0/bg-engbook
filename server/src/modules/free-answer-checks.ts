/** Recognize a taught form error only at the beginning of a Discord reply.
 *
 * This intentionally does not grade general modal questions or scan quoted
 * examples. All other forms and task relevance are left to the reviewer.
 */
export function hasExtraToAfterDiscordModal(answer: string): boolean {
  return /(?:^|[.!?;\n])\s*(?:(?:can|could)\s+you|let['’]s)\s+to\s+[a-z]+\b/i.test(answer);
}
