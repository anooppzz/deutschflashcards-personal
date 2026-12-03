// 🔍 What the search shows before anything is typed: the learner's last
// searches (🕘 Zuletzt gesucht) and a few suggestions (💡 Vorschläge) - words
// from the 📕 Fehlerheft and grammar topics that are due again, or some
// starting points for a learner who has neither yet.
//
// history: ["Wohnung", "Dativ", …] newest first, at most HISTORY_MAX.
// A search is remembered when the learner presses Enter, opens a result or
// closes the search with a query of at least MIN_QUERY letters.
import { fold, MIN_QUERY } from "./globalSearch";

export const HISTORY_MAX = 8;

// The history after one search. The same word typed differently ("wohnung",
// "Wohnung ") counts once, in its newest spelling. Same array when nothing
// changed, so callers can skip saving.
export const addSearch = (history, query) => {
  const q = (query || "").trim().replace(/\s+/g, " ");
  if (q.length < MIN_QUERY) return history;
  if (history[0] === q) return history;
  const key = fold(q);
  return [q, ...history.filter((h) => fold(h) !== key)].slice(0, HISTORY_MAX);
};

export const removeSearch = (history, query) => history.filter((h) => h !== query);

// A saved history that is no longer what we expect (an old format, a broken
// backup) becomes an empty one.
export const cleanHistory = (v) =>
  Array.isArray(v) ? v.filter((h) => typeof h === "string" && h.trim().length >= MIN_QUERY).slice(0, HISTORY_MAX) : [];

// The word to search for a card: its front without the article
// ("die Rechnung" → "Rechnung"), without the · of separable verbs.
export const searchTermOf = (card) => card.front.replace(/^(der\/die|der|die|das)\s+/, "").replace(/·/g, "");

// Starting points when there is no Fehlerheft or due grammar yet: one word
// and the grammar the learner looks up most at A2.
export const STARTER_SEARCHES = ["Dativ", "Perfekt", "weil", "Adjektivendungen", "Wohnung", "trotzdem"];

// Suggestions: { words: [{ term, card }], topics: [{ key, title }], starters: [] }
// mistakeCards: cards from the Fehlerheft, worst first; dueTopics: due grammar
// topics. A word already in the history isn't suggested again.
export const searchSuggestions = ({ mistakeCards = [], dueTopics = [], history = [], maxWords = 4, maxTopics = 3 }) => {
  const seen = new Set(history.map(fold));
  const words = [];
  for (const card of mistakeCards) {
    if (words.length >= maxWords) break;
    const term = searchTermOf(card);
    const key = fold(term);
    if (term.length < MIN_QUERY || seen.has(key)) continue;
    seen.add(key);
    words.push({ term, card });
  }
  const topics = dueTopics.slice(0, maxTopics);
  const starters = words.length || topics.length ? [] : STARTER_SEARCHES.filter((s) => !seen.has(fold(s)));
  return { words, topics, starters };
};
