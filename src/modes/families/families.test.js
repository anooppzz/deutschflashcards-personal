import { describe, it, expect } from "vitest";
import { VERB_FAMILIES, ALL_CARDS, DECK_SOURCE, EXTRA_BY_KEY, LIST_BY_KEY, VERB_FORMS, familyCardIds } from "../../data";
import { idOf } from "../../engine";
import { splitPrefix, auxOf, INSEPARABLE } from "./families";

// 🌳 Verbfamilien (data/families/verb-families.json): rows point at existing
// cards - never copies; new verbs live in the 🌳 Verbfamilien chapter.
const CARD = new Map(ALL_CARDS.map((c) => [idOf(c.deck, c.front), c]));
const CHAPTER = EXTRA_BY_KEY.verbfamilien;

describe("verb families", () => {
  it("have unique keys that are no deck or list key", () => {
    const keys = VERB_FAMILIES.map((f) => f.key);
    expect(new Set(keys).size).toBe(keys.length);
    keys.forEach((k) => expect(k in DECK_SOURCE || k in LIST_BY_KEY).toBe(false));
  });

  it("name only cards that exist (renamed a card? update its id here too)", () => {
    const missing = VERB_FAMILIES.flatMap((f) => [...f.base, ...f.rows.flatMap((r) => r.cards)].filter((id) => !CARD.has(id)).map((id) => `${f.key}: ${id}`));
    expect(missing).toEqual([]);
  });

  it("every row is the base verb with a prefix, marked separable or not correctly", () => {
    const bad = VERB_FAMILIES.flatMap((f) => f.rows.filter((r) => {
      const front = CARD.get(r.cards[0]).front;
      const { prefix } = splitPrefix(front, f.verb);
      if (!prefix || typeof r.sep !== "boolean" || typeof r.guess !== "boolean") return true;
      if (front.includes("·") && !r.sep) return true;
      return INSEPARABLE.includes(prefix) && r.sep;
    }).map((r) => `${f.key}: ${r.cards[0]}`));
    expect(bad).toEqual([]);
  });

  it("every verb has a Perfekt (for the ⚠ helper-verb check) and shows once per family", () => {
    VERB_FAMILIES.forEach((f) => {
      const ids = familyCardIds(f);
      expect(new Set(ids).size).toBe(ids.length);
      ids.forEach((id) => expect(auxOf(VERB_FORMS.get(id)), id).toMatch(/^(hat|ist)(\/(hat|ist))?$/));
      expect(f.rows.length).toBeGreaterThanOrEqual(2);
    });
  });

  it("quiz: 3 questions, one blank, 3 options, the answer among them", () => {
    VERB_FAMILIES.forEach((f) => {
      expect(f.quiz.length, f.key).toBe(3);
      f.quiz.forEach((q) => {
        expect(q.q.split("___").length, q.q).toBe(2);
        expect(q.options.length).toBe(3);
        expect(new Set(q.options).size).toBe(3);
        expect(q.options).toContain(q.answer);
        expect(q.en && /[.!?]$/.test(q.q)).toBeTruthy();
      });
    });
  });

  it("the 🌳 chapter shows every family verb: its own new cards + alsoCards for the rest", () => {
    const own = new Set(CHAPTER.cards.map((c) => idOf("verbfamilien", c.front)));
    const used = [...new Set(VERB_FAMILIES.flatMap(familyCardIds))];
    expect(CHAPTER.cards.map((c) => idOf("verbfamilien", c.front)).filter((id) => !used.includes(id))).toEqual([]);
    expect([...CHAPTER.alsoCards].sort()).toEqual(used.filter((id) => !own.has(id)).sort());
  });
});

describe("splitPrefix", () => {
  it("splits separable, inseparable and reflexive fronts", () => {
    expect(splitPrefix("auf·machen", "machen")).toEqual({ prefix: "auf", rest: "machen", sich: false });
    expect(splitPrefix("anmachen", "machen").prefix).toBe("an");
    expect(splitPrefix("gefallen", "fallen").prefix).toBe("ge");
    expect(splitPrefix("vor·stellen (sich)", "stellen")).toEqual({ prefix: "vor", rest: "stellen", sich: true });
    expect(splitPrefix("machen", "machen").prefix).toBe("");
    expect(splitPrefix("an·erkennen", "kennen")).toEqual({ prefix: "an", rest: "erkennen", sich: false });
  });
});
