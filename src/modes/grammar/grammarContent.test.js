import { describe, it, expect } from "vitest";
import { localize, parseHighlights, isGloss } from "./richText";
import GRAMMAR_TOPICS from "../../data/grammar/topics.json";
import { GLOSSARY_KEY } from "./GrammarSections";
import GRAMMAR_EXERCISES from "../../data/grammar/exercises.json";

describe("parseHighlights", () => {
  it("splits **marked** parts out", () => {
    expect(parseHighlights("wohn**st**")).toEqual([{ text: "wohn", hl: false }, { text: "st", hl: true }]);
    expect(parseHighlights("gr**ö**ß**er**")).toEqual([
      { text: "gr", hl: false }, { text: "ö", hl: true }, { text: "ß", hl: false }, { text: "er", hl: true },
    ]);
  });

  it("leaves text without markup alone", () => {
    expect(parseHighlights("die Zeitung")).toEqual([{ text: "die Zeitung", hl: false }]);
    expect(parseHighlights("")).toEqual([]);
  });
});

describe("localize", () => {
  it("returns plain strings as they are", () => {
    expect(localize("wohnen", "en")).toBe("wohnen");
  });
  it("picks the language, falling back to en then de", () => {
    const t = { de: "Endung", en: "Ending" };
    expect(localize(t, "de")).toBe("Endung");
    expect(localize(t, "uk")).toBe("Ending");
    expect(localize({ de: "nur deutsch" }, "en")).toBe("nur deutsch");
  });
});

// Every piece of text in a topic, with a label saying where it is.
const textsOf = (topic) => {
  const out = [["title", topic.title], ["summary", topic.summary]];
  if (topic.intro) for (const k of ["what", "when", "english", "remember"]) out.push([`intro.${k}`, topic.intro[k]]);
  topic.sections.forEach((s, i) => {
    const at = `sections[${i}] (${s.type})`;
    if (s.title) out.push([`${at}.title`, s.title]);
    if (s.type === "table") {
      s.head.forEach((h, c) => out.push([`${at}.head[${c}]`, h]));
      // a German cell with its meaning ({ t, en }) counts as German + English
      s.rows.forEach((row, r) => row.forEach((cell, c) => out.push([`${at}.rows[${r}][${c}]`, isGloss(cell) ? { de: cell.t, en: cell.en } : cell])));
    }
    if (s.type === "points") s.items.forEach((item, j) => out.push([`${at}.items[${j}]`, isGloss(item) ? { de: item.t, en: item.en } : item]));
    if (s.type === "warning") out.push([`${at}.text`, s.text]);
  });
  return out;
};

describe("grammar topic groups", () => {
  it("every topic has a group in German and English", () => {
    const bad = GRAMMAR_TOPICS.filter((t) => !(t.group && t.group.de && t.group.en)).map((t) => t.key);
    expect(bad).toEqual([]);
  });

  it("each group's topics sit together (headings show where the group changes)", () => {
    const order = GRAMMAR_TOPICS.map((t) => t.group.de).filter((g, i, all) => i === 0 || g !== all[i - 1]);
    expect(order).toEqual([...new Set(order)]);
  });

  it("topic keys are unique", () => {
    const keys = GRAMMAR_TOPICS.map((t) => t.key);
    expect(keys).toEqual([...new Set(keys)]);
  });
});

describe("grammar topics data", () => {
  it.each(GRAMMAR_TOPICS.map((t) => [t.key, t]))("%s is structured", (key, topic) => {
    expect(topic.summary).toBeTruthy();
    expect(Array.isArray(topic.sections) && topic.sections.length).toBeTruthy();
    for (const s of topic.sections) {
      expect(["table", "points", "warning"]).toContain(s.type);
      if (s.type === "table") {
        expect(s.rows.length).toBeGreaterThan(0);
        for (const row of s.rows) expect(row).toHaveLength(s.head.length);
      }
      if (s.type === "points") expect(s.items.length).toBeGreaterThan(0);
    }
  });

  it.each(GRAMMAR_TOPICS.map((t) => [t.key, t]))("%s has German and English for every text, and balanced **", (key, topic) => {
    const problems = [];
    for (const [where, text] of textsOf(topic)) {
      const variants = typeof text === "string" ? [text] : [text.de, text.en];
      if (typeof text !== "string" && !(text.de && text.en)) problems.push(`${where}: missing de or en`);
      for (const v of variants) {
        if (typeof v === "string" && (v.split("**").length - 1) % 2 !== 0) problems.push(`${where}: unbalanced ** in "${v}"`);
      }
    }
    expect(problems).toEqual([]);
  });
});

describe("🧭 Worum geht's? and complete sentences", () => {
  it("every topic has an intro: what it is, when you need it, compared with English, a sentence to remember", () => {
    const bad = GRAMMAR_TOPICS.filter((t) => {
      const i = t.intro;
      return !(i && ["what", "when", "english", "remember"].every((k) => i[k]?.de && i[k]?.en));
    }).map((t) => t.key);
    expect(bad).toEqual([]);
  });

  it("intros and examples are complete sentences, without …", () => {
    const bad = [];
    for (const t of GRAMMAR_TOPICS) {
      const texts = [t.intro, ...t.examples].flatMap((x) => (x ? Object.values(x).flatMap((v) => (typeof v === "string" ? [v] : Object.values(v))) : []));
      for (const v of texts) if (v.includes("…")) bad.push(`${t.key}: ${v}`);
    }
    expect(bad).toEqual([]);
  });

  // "…" may stand for a pattern (ge- … -t, entweder … oder) or end a list, but
  // an example sentence must not be cut off: no "…, weil …" fragments,
  // no "Wenn ich Zeit habe, …", no "Könnten Sie …?".
  it("no cut-off example sentences anywhere in a topic", () => {
    const cutOff = [/(^|[:·→(✅❌–]\s?)…,/, /, …/, /\b(dass|ob) …/, /…\?/];
    const bad = [];
    for (const t of GRAMMAR_TOPICS) {
      for (const [where, field] of textsOf(t)) {
        const values = typeof field === "string" ? [field] : Object.values(field);
        for (const v of values) if (cutOff.some((re) => re.test(v.replace(/\*\*/g, "")))) bad.push(`${t.key} ${where}: ${v}`);
      }
    }
    expect(bad).toEqual([]);
  });
});

describe("help for learners", () => {
  it("every topic names at least one common mistake (⚠ warning)", () => {
    expect(GRAMMAR_TOPICS.filter((t) => !t.sections.some((s) => s.type === "warning")).map((t) => t.key)).toEqual([]);
  });

  it("📘 the grammar words topic exists and comes first", () => {
    expect(GRAMMAR_TOPICS[0].key).toBe(GLOSSARY_KEY);
  });
});

describe("🇬🇧 German in tables comes with its English", () => {
  it("a German table cell with a meaning has both parts", () => {
    const bad = [];
    for (const t of GRAMMAR_TOPICS) for (const s of t.sections) if (s.type === "table")
      for (const row of s.rows) for (const cell of row) if (isGloss(cell) && !(cell.t.trim() && cell.en?.trim())) bad.push(`${t.key}: ${cell.t}`);
    expect(bad).toEqual([]);
  });

  // tables with an "English" / "Meaning" column already translate their rows
  it("every German sentence in a table can show its English", () => {
    const bad = [];
    for (const t of GRAMMAR_TOPICS) {
      for (const s of t.sections) {
        if (s.type !== "table") continue;
        if (s.head.some((h) => /english|meaning/i.test(localize(h, "en")))) continue;
        for (const row of s.rows) for (const cell of row) {
          const plain = typeof cell === "string" ? cell.replace(/\*\*/g, "") : "";
          if (plain.split(" ").length >= 3 && /[.!?]$/.test(plain)) bad.push(`${t.key}: ${cell}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it("localize shows the German of such a cell in every language", () => {
    const cell = { t: "Ich stehe auf.", en: "I get up." };
    expect(localize(cell, "en")).toBe("Ich stehe auf.");
    expect(localize(cell, "de")).toBe("Ich stehe auf.");
    expect(isGloss(cell)).toBe(true);
    expect(isGloss({ de: "Endung", en: "Ending" })).toBe(false);
  });
});

describe("✏️ Üben exercises", () => {
  it("every topic has at least 4 exercises, and no exercises without a topic", () => {
    const keys = GRAMMAR_TOPICS.map((t) => t.key);
    expect(keys.filter((k) => !(GRAMMAR_EXERCISES[k] && GRAMMAR_EXERCISES[k].length >= 4))).toEqual([]);
    expect(Object.keys(GRAMMAR_EXERCISES).filter((k) => !keys.includes(k))).toEqual([]);
  });

  it("each exercise has one blank, distinct options containing the answer, and a reason in both languages", () => {
    const bad = [];
    for (const [key, items] of Object.entries(GRAMMAR_EXERCISES)) {
      items.forEach((e, i) => {
        const at = `${key}[${i}]`;
        if (e.q.split("___").length !== 2) bad.push(`${at}: needs exactly one ___`);
        if (!e.options.includes(e.answer)) bad.push(`${at}: answer not among options`);
        if (new Set(e.options).size !== e.options.length) bad.push(`${at}: duplicate options`);
        if (e.options.length < 3) bad.push(`${at}: fewer than 3 options`);
        if (!(e.why && e.why.de && e.why.en)) bad.push(`${at}: why needs de and en`);
        if (!e.en) bad.push(`${at}: missing English sentence`);
      });
    }
    expect(bad).toEqual([]);
  });
});

describe("✏️ Üben doesn't give the answer away", () => {
  const norm = (s) => s.replace(/\*\*/g, "").toLowerCase().replace(/[^a-zäöüß ]/g, "").trim();
  const allText = (topic) => [
    ...textsOf(topic).flatMap(([, f]) => (typeof f === "string" ? [f] : Object.values(f))),
    ...topic.examples.flatMap((e) => [e.de, e.en]),
  ].map(norm);
  it("no exercise sentence (answer filled in) appears in its own topic", () => {
    const bad = [];
    for (const topic of GRAMMAR_TOPICS) {
      const texts = allText(topic);
      (GRAMMAR_EXERCISES[topic.key] || []).forEach((e, i) => {
        const fill = e.answer === "keine Endung" ? "" : e.answer.replace(/^-/, "");
        const filled = norm(e.q.replace("___", fill).split("(")[0]);
        if (filled.length > 12 && texts.some((t) => t.includes(filled))) bad.push(`${topic.key}[${i}]: ${e.q}`);
      });
    }
    expect(bad).toEqual([]);
  });
});

// A bullet that is a German sentence to learn must be { t, en }: the German
// always shows, the English on tap. As { de, en } a reader with English (or
// another language) set sees only the translation - the German is hidden.
// Heuristic: the English shares no German word (4+ letters) with the German.
describe("German sentences in bullets stay visible", () => {
  const words = (s) => new Set((s.replace(/\*\*/g, "").match(/[A-Za-zÄÖÜäöüß]{4,}/g) || []).map((w) => w.toLowerCase()));
  const hidden = GRAMMAR_TOPICS.flatMap((t) => (t.sections || [])
    .filter((s) => s.type === "points")
    .flatMap((s) => s.items
      .filter((it) => typeof it === "object" && it.t == null && it.de && it.en)
      .filter((it) => { const en = words(it.en); return ![...words(it.de)].some((w) => en.has(w)); })
      .map((it) => `${t.key}: ${it.de}`)));
  // topics already converted: no hidden German at all
  const DONE = ["praep-ort", "indirekte-fragen", "welcher-dieser", "lassen", "relativsatz"];

  it("converted topics show every German sentence", () => {
    expect(hidden.filter((h) => DONE.some((k) => h.startsWith(`${k}: `)))).toEqual([]);
  });

  it("the rest only gets fewer (convert a topic, then add it to DONE and lower the number)", () => {
    expect(hidden.length).toBeLessThanOrEqual(19);
  });

  it("{ t, en } bullets have both texts", () => {
    const bad = GRAMMAR_TOPICS.flatMap((t) => (t.sections || []).filter((s) => s.type === "points")
      .flatMap((s) => s.items.filter((it) => it && it.t != null && !(it.t.trim() && it.en && it.en.trim())).map(() => t.key)));
    expect(bad).toEqual([]);
  });
});
