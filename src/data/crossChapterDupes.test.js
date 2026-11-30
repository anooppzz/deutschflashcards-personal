import { describe, it, expect } from "vitest";
import { ALL_CARDS } from "./index";

// Rule: a word that is already a card elsewhere is LINKED (alsoCards), never copied.
// Existing copies are listed in KNOWN (the learner asked for them, or they pre-date
// the rule). A new copy fails here - link it in the chapter's "alsoCards" instead.
const KNOWN = new Set(
  ["lassen", "tragen", "waschen", "finden", "schieben", "schreiben", "steigen", "sitzen", "verstehen", "als", "zurzeit", "die stelle", "studieren", "genau", "rund", "das glas", "die rechnung", "das wetter", "die reise", "das fest", "die post", "über", "zwischen", "der moment", "stimmen", "der wunsch", "der reiseführer", "das getränk", "gemeinsam", "frisch", "erleben"],
);

describe("no new duplicate cards", () => {
  it("each front is a card in one deck only", () => {
    const by = new Map();
    for (const c of ALL_CARDS) {
      const k = c.front.toLowerCase();
      by.set(k, [...(by.get(k) || []), c.deck]);
    }
    const dupes = [...by].filter(([k, decks]) => new Set(decks).size > 1 && !KNOWN.has(k)).map(([k, d]) => `${k}: ${d.join(", ")}`);
    expect(dupes.join("\n")).toBe("");
  });
});
