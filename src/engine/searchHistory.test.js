import { describe, it, expect } from "vitest";
import { addSearch, removeSearch, cleanHistory, searchTermOf, searchSuggestions, HISTORY_MAX, STARTER_SEARCHES } from "./searchHistory";
import { searchCards, searchGrammar, buildGrammarSearchIndex } from "./globalSearch";
import { ALL_CARDS, GRAMMAR_TOPICS } from "../data";

describe("search history", () => {
  it("puts the newest search first and keeps each word once", () => {
    let h = addSearch([], "Wohnung");
    h = addSearch(h, "Dativ");
    h = addSearch(h, " wohnung ");
    expect(h).toEqual(["wohnung", "Dativ"]);
  });
  it("treats umlaut spellings as the same word", () => {
    expect(addSearch(["Frühstück"], "fruehstueck")).toEqual(["fruehstueck"]);
  });
  it("ignores too-short queries and returns the same array", () => {
    const h = ["Dativ"];
    expect(addSearch(h, "a")).toBe(h);
    expect(addSearch(h, "Dativ")).toBe(h);
  });
  it("keeps at most HISTORY_MAX", () => {
    let h = [];
    for (let i = 0; i < HISTORY_MAX + 5; i++) h = addSearch(h, `wort${i}`);
    expect(h).toHaveLength(HISTORY_MAX);
    expect(h[0]).toBe(`wort${HISTORY_MAX + 4}`);
  });
  it("removes one entry and cleans broken saved data", () => {
    expect(removeSearch(["a1", "b2"], "a1")).toEqual(["b2"]);
    expect(cleanHistory(null)).toEqual([]);
    expect(cleanHistory(["Dativ", 3, "", null])).toEqual(["Dativ"]);
  });
});

describe("search suggestions", () => {
  it("drops the article and the separable-verb dot", () => {
    expect(searchTermOf({ front: "die Rechnung" })).toBe("Rechnung");
    expect(searchTermOf({ front: "an·kreuzen" })).toBe("ankreuzen");
  });
  it("suggests Fehlerheft words not already in the history", () => {
    const cards = [{ front: "die Rechnung" }, { front: "der Kunde" }];
    const s = searchSuggestions({ mistakeCards: cards, history: ["rechnung"] });
    expect(s.words.map((w) => w.term)).toEqual(["Kunde"]);
    expect(s.starters).toEqual([]);
  });
  it("offers starters when there is nothing else", () => {
    expect(searchSuggestions({}).starters).toEqual(STARTER_SEARCHES);
  });
  it("every starter finds something in the app", () => {
    const index = buildGrammarSearchIndex(GRAMMAR_TOPICS);
    for (const s of STARTER_SEARCHES) {
      const n = searchCards(ALL_CARDS, s).length + searchGrammar(index, s, "en").length;
      expect(n, s).toBeGreaterThan(0);
    }
  });
});
