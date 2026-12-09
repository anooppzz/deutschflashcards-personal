// 🎵 Satzmelodie: arrows that show where the voice goes, worked out from the
// punctuation (Menschen A2 Arbeitsbuch, "Training: Aussprache – Satzmelodie"):
//   ↘ statements, W-questions, exclamations · ↗ yes/no questions and short
//   follow-ups (Und du? Wie bitte?) · → the sentence goes on (at a comma).
// The stressed word (Satzakzent) can't be found by rules: it is marked by hand
// in 🧱 Sätze lines (`marked`). Shown only when the learner switches it on
// (☰ Mehr → 🎵 Satzmelodie; off by default).
import { useSyncExternalStore } from "react";
import { STORAGE_KEYS } from "../constants";

const W_WORDS = new Set([
  "wer", "wen", "wem", "wessen", "was", "wann", "wo", "woher", "wohin", "warum", "weshalb", "wieso", "wie",
  "welche", "welcher", "welches", "welchen", "welchem", "wofür", "worauf", "womit", "wovon", "worüber", "woran",
  "wozu", "wobei", "worum", "wonach", "woraus",
]);
// "Mit wem …?", "Seit wann …?", "Um wie viel Uhr …?": a preposition before the W-word
const PREPS = new Set(["mit", "seit", "um", "für", "an", "auf", "aus", "in", "bei", "von", "zu", "nach", "über", "ab", "bis", "gegen", "ohne"]);
// little words before the real start: "Und wo wohnst du?", "Na, wie geht's?"
const LEAD = new Set(["und", "aber", "oder", "also", "na", "ach", "denn", "ja", "nein", "ok", "okay", "dann", "sondern", "oh", "ah"]);
// abbreviations whose dot doesn't end a sentence
const ABBREV = new Set(["z", "b", "bzw", "usw", "ca", "nr", "dr", "hr", "fr", "pl", "st", "inkl", "evtl", "ggf", "u", "a", "etc", "vgl", "str", "tel", "min", "max", "std"]);
const CLOSERS = "“”\"'’»«)]";

const wordsOf = (s) => (s.toLowerCase().match(/\p{L}+(?:'\p{L}+)?/gu) || []);

// a question ending in "?": W-question → ↘, otherwise (yes/no, follow-up) → ↗
export const questionArrow = (sentence) => {
  // "Entschuldigung, wo …?", "Sag mal, …": a short lead-in before the first comma
  const clauses = sentence.split(",");
  while (clauses.length > 1) {
    const w = wordsOf(clauses[0]);
    if (w.length > 2 || (w.length && W_WORDS.has(w[0]))) break;
    clauses.shift();
  }
  const words = wordsOf(clauses.join(","));
  while (words.length > 1 && LEAD.has(words[0])) words.shift();
  if (!words.length) return "↗";
  if (words[0] === "wie" && words[1] === "bitte") return "↗"; // Nachfrage
  if (W_WORDS.has(words[0])) return "↘";
  if (PREPS.has(words[0]) && W_WORDS.has(words[1])) return "↘";
  return "↗";
};

// where the arrows go: [{ at, arrow }] – `at` is the index in `text` after
// which the arrow is shown (after the punctuation and a closing quote)
export const melodyMarks = (text) => {
  const marks = [];
  if (!text) return marks;
  let start = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === "," || ch === ";") {
      // only in the middle of a sentence: "1,50" (no space) and a comma at the end are not
      if (/\s/.test(text[i + 1] || "") && /\p{L}|\d|„|"/u.test(text.slice(i + 1).trim()[0] || "")) marks.push({ at: i + 1, arrow: "→" });
      continue;
    }
    if (ch !== "." && ch !== "!" && ch !== "?") continue;
    // "?!", "!!": the last one of a run
    let j = i + 1;
    let isQuestion = ch === "?";
    while (j < text.length && ".!?".includes(text[j])) { if (text[j] === "?") isQuestion = true; j += 1; }
    if (ch === "." && text[i + 1] === ".") { i = j - 1; continue; } // "..." – no mark
    while (j < text.length && CLOSERS.includes(text[j])) j += 1;
    const next = text[j];
    const atEnd = j >= text.length;
    if (!atEnd && !/\s|,/.test(next)) { i = j - 1; continue; } // "z.B", "3.5"
    if (ch === "." && !atEnd) {
      const before = text.slice(start, i).match(/(\p{L}+|\d+)$/u);
      const word = before ? before[1] : "";
      if (/^\d+$/.test(word)) { i = j - 1; continue; } // "am 3. Mai"
      if (ABBREV.has(word.toLowerCase()) && word.length <= 4) { i = j - 1; continue; } // "z. B."
    }
    const arrow = isQuestion ? questionArrow(text.slice(start, i)) : "↘";
    marks.push({ at: j, arrow });
    if (next === ",") j += 1; // „Super!“, sagt sie. – the comma belongs to the quote's end
    i = j - 1;
    start = j;
  }
  return marks;
};

// the text from `start` cut into parts with the arrows between them:
// [{ text }, { arrow }, { text } …] – for a piece of a longer text (📰 Lesen
// segments) pass the piece's start offset and the marks of the whole text
export const melodyParts = (text, start = 0, marks = melodyMarks(text)) => {
  const parts = [];
  let from = 0;
  for (const m of marks) {
    const at = m.at - start;
    if (at <= 0 || at > text.length) continue;
    if (at > from) parts.push({ text: text.slice(from, at) });
    parts.push({ arrow: m.arrow });
    from = at;
  }
  if (from < text.length) parts.push({ text: text.slice(from) });
  return parts;
};

// ---- the on/off setting (off by default) ----
const listeners = new Set();
const read = () => {
  try { return localStorage.getItem(STORAGE_KEYS.MELODY) === "on"; } catch { return false; }
};
export const setMelodyOn = (on) => {
  try { localStorage.setItem(STORAGE_KEYS.MELODY, on ? "on" : "off"); } catch { /* storage off */ }
  listeners.forEach((fn) => fn());
};
const subscribe = (fn) => {
  listeners.add(fn);
  const onStorage = (e) => { if (e.key === STORAGE_KEYS.MELODY) fn(); };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(fn); window.removeEventListener("storage", onStorage); };
};
export const useMelodyOn = () => useSyncExternalStore(subscribe, read, () => false);
