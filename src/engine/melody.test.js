import { describe, it, expect } from "vitest";
import { melodyMarks, melodyParts, questionArrow } from "./melody";
import { CHUNK_SETS } from "../data";

const arrows = (t) => melodyMarks(t).map((m) => m.arrow).join(" ");
const shown = (t) => melodyParts(t).map((p) => p.arrow || p.text).join("");

describe("🎵 Satzmelodie from punctuation", () => {
  it("statements and exclamations go down, at a comma the voice stays", () => {
    expect(arrows("Ich mache lieber Sport.")).toBe("↘");
    expect(arrows("Das ist ja super!")).toBe("↘");
    expect(arrows("Ich glaube, du liest nicht gern.")).toBe("→ ↘");
    expect(shown("Na ja, es geht.")).toBe("Na ja,→ es geht.↘");
  });
  it("W-questions go down, yes/no questions and follow-ups go up", () => {
    expect(questionArrow("Wo kaufst du deine Bücher")).toBe("↘");
    expect(questionArrow("Und wie lange brauchst du noch")).toBe("↘");
    expect(questionArrow("Mit wem fährst du in den Urlaub")).toBe("↘");
    expect(questionArrow("Entschuldigung, wo ist der Bahnhof")).toBe("↘");
    expect(questionArrow("Liest du gern Krimis")).toBe("↗");
    expect(questionArrow("Und du")).toBe("↗");
    expect(questionArrow("Wie bitte")).toBe("↗");
    expect(questionArrow("Wenn du Zeit hast, kommst du mit")).toBe("↗");
    expect(questionArrow("Du kommst morgen, oder")).toBe("↗");
  });
  it("no false sentence ends: dates, abbreviations, numbers, dots", () => {
    expect(arrows("Am 3. Mai fahre ich z. B. nach Wien.")).toBe("↘");
    expect(arrows("Das kostet 1,50 Euro.")).toBe("↘");
    expect(arrows("Na ja ...")).toBe("");
    expect(arrows("ohne Punkt")).toBe("");
  });
  it("several sentences and quotes", () => {
    expect(arrows("Echt? Kann ich ihn danach lesen?")).toBe("↗ ↗");
    expect(arrows("„Endlich zu Hause!“, sagt Anna.")).toBe("↘ ↘");
  });
  it("a piece of a longer text gets only its own arrows", () => {
    const text = "Wo wohnst du? Ich wohne in Wien.";
    const marks = melodyMarks(text);
    expect(melodyParts("Ich wohne in Wien.", 14, marks)).toEqual([{ text: "Ich wohne in Wien." }, { arrow: "↘" }]);
  });
  it("agrees with the hand-marked 👄 Satzmelodie drill", () => {
    const marked = CHUNK_SETS.flatMap((s) => [...s.sentences, ...s.dialogues.flatMap((d) => d.lines)]).filter((l) => l.marked);
    expect(marked.length).toBeGreaterThan(10);
    for (const l of marked) expect(arrows(l.de), l.marked).toBe((l.marked.match(/[↘↗→]/g) || []).join(" "));
  });
});
