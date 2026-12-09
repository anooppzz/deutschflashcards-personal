// Every localStorage key the app uses, in one place. Centralizing these
// prevents accidental key collisions and makes it obvious at a glance what
// gets persisted. If you add a new piece of persisted state, add its key
// here rather than inlining a string literal at the call site.
export const STORAGE_KEYS = {
  PROGRESS: "progress:v1",
  STREAK: "streak:v1",
  LANG: "lang:v1",
  CUSTOM_LANGS: "customLangs:v1",
  WELCOME_SEEN: "welcomeSeen:v1",
  ARTICLE_SIZE: "articleSize:v1",
  CLOZE_SIZE: "clozeSize:v1",
  TABS: "tabs:v1", // selected topics, restored on reload
  MODE: "mode:v1", // last study mode
  BACKUP_AT: "backupAt:v1", // when the learner last saved a backup file
  FORMS_KIND: "formsKind:v1", // Formen trainer: "perfekt" or "plural"
  GRAMMAR_SCORES: "grammarScores:v1", // best ✏️ Üben score per grammar topic
  GRAMMAR_TIP_SEEN: "grammarTipSeen:v1", // "1" = the 💡 "So lernst du ein Thema" tip was closed
  MISTAKES: "mistakes:v1", // 📕 Fehlerheft: wrong answers until fixed (engine/mistakes.js)
  SEEN_NEW: "seenNewTopics:v1", // new chapters already opened or dismissed (engine/newTopics.js)
  REVERSE_PROMPT: "reversePrompt:v1", // Reverse mode: "meaning" (read) or "audio" (🎧 Hören)
  READING_SCORES: "readingScores:v1", // 📰 Lesen: best question score per text
  DAILY: "daily:v1", // 🎯 Heute lernen: what was done today (engine/dailyPlan.js)
  NEW_PER_DAY: "newPerDay:v1", // 🎯 daily goal for new words
  GRAMMAR_REVIEW: "grammarReview:v1", // 📅 when each grammar topic is due again (engine/grammarReview.js)
  DTZ_RESULTS: "dtzResults:v1", // 🎓 DTZ trainer: last results [{ at, mode, label, right, total }]
  DTZ_WRITING: "dtzWriting:v1", // ✍️ DTZ Schreiben: draft text + ticked Leitpunkte per task
  DTZ_STT: "dtzSpeechToText:v1", // 🗣 Sprechen: "on" = 📝 Mitschrift with Google speech recognition (off by default)
  AI_INBOX: "aiInbox:v1", // 📥 KI-Eingang: AI answers to add to the app later (engine/aiInbox.js)
  WRITING_WEAK: "writingWeak:v1", // 🔍 Fehler-Check: "Das mache ich oft falsch" { ticked: [round keys], own: [text] }
  TEXT_CHECK: "textCheck:v1", // ✍️ Text prüfen: the text being checked (draft)
  SEARCH_HISTORY: "searchHistory:v1", // 🔍 🕘 Zuletzt gesucht: the last searches, newest first (engine/searchHistory.js)
  MELODY: "melody:v1", // 🎵 Satzmelodie: "on" = arrows ↘ ↗ → on example sentences (engine/melody.js; off by default)
};

// Keys that stay on this device only. They are deliberately NOT in
// STORAGE_KEYS, so the backup file (engine/backup.js) never contains them and
// a restore never overwrites or deletes them. The AI key must never leave the
// phone; the repo and the backup file can be seen by others.
export const DEVICE_ONLY_KEYS = {
  AI: "aiAssistant:device:v1", // 🤖 KI-Assistent: on/off, provider, model, API keys (engine/ai.js)
};
