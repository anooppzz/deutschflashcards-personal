# Activity log

The handoff between chat sessions. **Pending** is what's open; the **log** below is what
was done, newest first. Every change adds a log entry here in the same commit
(see `CLAUDE.md`, rule 5).

## Handover (2026-12-02)

**State:** everything from the last session is committed, pushed and deployed (last app
change `6715def`). Nothing is half-built.

**Done in that session:** Lektion 13–19 gap check against the books and the gaps closed;
🧱 Sätze for Sprachen lernen and Kultur; 👄 pronunciation drills L13–19; "L13 · …" numbers in
📚 Themen; a Text prüfen false alarm fixed.

**On the learner's PC only (not in git):**
- `Menschen/` – textbook PDFs (A2.2 Kursbuch + Arbeitsbuch, Lektion 13–24, and an A1.2
  glossary). Git-ignored; **never commit them or copy book texts, exercises or pictures**
  (public repo). Write our own sentences.
- `docs/menschen-a2-gap-report.md` – the full gap report, deliberately left untracked.
  Don't `git add -A`.

**Open from the report (not requested yet – let the learner choose):** module review quiz
(after L13–15, 16–18, 19–21) · "Das kann ich" checklist per chapter · picture mode · short
writing tasks per chapter · learning tips. Lektion 20–24 were added on 2026-12-02 (see the
log). Not checked: Lektion 1–12 (no
A2.1 books); articles/plurals/meanings of older cards were not proofread.

**Working on the learner's Windows PC:** no Node/npm and no `gh`; use Bun:
`bun run --bun test` · `lint` · `build` · `ids:update` (install: `bun install --no-save`,
and don't commit `bun.lock`). No Playwright: for the 360/390px check serve `dist` with
`python -m http.server` through a temporary `.claude/launch.json` and the built-in browser,
then delete it. Check the Actions run with
`curl https://api.github.com/repos/anooppzz/deutschflashcards-personal/actions/runs?head_sha=<sha>`.
`git fetch` before editing – other sessions push too.

**How the learner works:** asks in short messages, often from the phone; for app changes,
verify locally, ask "push it live?", then report the commit shown at the bottom of the app.

## Pending

- [ ] **Goethe B1 nouns (2026-12-11):** ~540 nouns from the Goethe-Zertifikat B1 list are still not
  in the app (not stored: re-extract them from the Goethe-Zertifikat B1 Wortliste PDF on
  www.goethe.de – allowed in the cloud environment – and compare with all decks). Done: Ämter & Recht, Arbeit & Beruf, Wohnen & Haushalt, Gesundheit. Next suggested:
  Verkehr & Reisen, Medien & Technik, Natur & Umwelt, Gesellschaft – one new "(B1)" chapter per theme, only when the learner asks.
- [ ] **🌳 Verbfamilien – learner feedback (2026-12-10):** check the 81 families on the phone.
  gehen, sprechen, rufen, the deck-check, web-check and Goethe-list families: done 2026-12-11.

- [ ] **👄 Pronunciation – learner feedback (2026-12-02):** drills exist for L13–19. Check on the
  phone that the stress in L14, L15 and L19 sounds right in the phone voice.

- [ ] **📊 Alle Formen – learner review (asked 2026-10-22):** show the learner where the
  buttons are (card back, 🔁 Formen after an answer, 📋 Wortlisten row) and adjust.
  (`um·ziehen`: done 2026-10-22, the learner chose "ist umgezogen".)

- [ ] **Grammar bullets with hidden German (19 left, 2026-11-12):** convert German sentences
  in `{de, en}` bullets to `{t, en}`, topic by topic (see the ratchet test's DONE list).
  (Piece 3, tap a grammar word for its meaning: done 2026-11-12, words.json. Possible next:
  the same in 🧱 Sätze and 📰 Lesen; more words as topics need them.)

- [ ] **Einheit 17 page numbers (2026-11-17):** the photos of the Einheit 17 grammar pages
  showed no page number except p. 97 (Kommunikation box). The `book` labels say only
  "Menschen A2 · Einheit 17" – add the pages if the learner tells us.

- [ ] **📌 grammarTopics for older chapters:** Einheit 13–19 have them (2026-11-30). Add
  them when the learner works on a chapter or sends its grammar page – from the book's
  boxes, not guessed. Add `id`/`book` to the sections they point at.

- [ ] **📋 Wortlisten – more from Grammatik aktiv:** "Wichtige Verben mit Präpositionen"
  (the next page after the dative verbs, not photographed yet). New lists go into
  `src/data/lists/lists.json` (see CLAUDE.md "Word lists").

- [ ] **NEXT WEEK – 🗣 Speaking practice (the learner asked for it on 2026-10-14).** Goal: say
  German out loud every day using each chapter's words and everyday phrases, record it,
  listen back later. Build it as one new area, "🗣 Sprechen üben", in the 🃏 Lernen row,
  separate from 🎓 DTZ → 🗣 Sprechen. Reuse `modes/exam/speakingMedia.js` (useRecorder,
  📝 useSpeechToText) and `engine/speech.js` (createPlayer).
  Agreed items, in order of value to the learner:
  1. ✅ **DONE 2026-10-15 – 🧱 Sätze (see the log).** Still open from it: the automatic
     word-by-word check (see ✅ CORRECTION below), more sets for other chapters.
     Original description: **Sätze & Dialoge per chapter (chunks to learn by heart)** – the learner's own idea
     and the core of this work. For each chapter: ~10 ready-made everyday sentences built
     from the chapter's words, plus 1–2 short dialogues (A/B lines), each line German +
     English, like the post-office role-play given in chat (Paket schicken, Päckchen or
     Paket, Wie viel kostet das?, Wo muss ich unterschreiben?). Steps per line: 🔊 listen →
     say it along (shadowing) → see only the English and say the German → 🎙 record. Data
     in a new `src/data/speaking/chunks.json` (`{ key = deck, sentences: [{de, en}],
     dialogues: [{title, lines: [{who, de, en}]}] }`), with a test like
     `engine/reading.test.js`. Start with 📦 Post & Pakete and 5–6 everyday chapters
     (Einkaufen, Arzt, Restaurant, Wohnung, Arbeit), plus one "Alltag / Überleben" set: Wie
     bitte?, Können Sie das wiederholen?, Sprechen Sie bitte langsamer, Wie sagt man … auf
     Deutsch?, Ich hätte gern …, Moment, ich überlege kurz.
  2. **🗣 Sprich-Karte:** a word card asks "Sag einen Satz mit …"; the learner speaks,
     🎙 records, 📝 (optional, Google) shows what was heard, then the card's example
     appears as a model to compare.
  3. **🎭 Rollenspiele per chapter:** the phone speaks role A (German voice) and waits; the
     learner answers as role B and records; then swap roles. Reuse the item 1 dialogues.
  4. **💬 Erzähl mal:** one short daily question to answer out loud in Perfekt ("Was hast du
     gestern gemacht?", "Wie war dein Wochenende?", "Was hast du heute eingekauft?") with
     2–3 useful chunks as help; record.
  - **🎧 Meine Aufnahmen (needed by 1–4):** ✅ storage done for 🧱 Sätze
    (engine/recordings.js, IndexedDB, one recording per line); still to do: a list of all
    recordings, and use it in items 2–4. Before: recordings lived in memory only and were
    lost when the page closed. Keep them on the device in **IndexedDB** (audio blobs: date,
    chapter, sentence), list them, ▶ play mine right after ▶ the phone's voice (compare),
    delete old ones, cap the total size. NOT in the backup file (too big) – say so in the UI.
  Also agreed (the learner said yes to all four on 2026-10-14):
  5. **🎧 Hörschleife:** hands-free playlist of a chapter's chunks: German → pause to repeat →
     English → German again, for walks and travel (createPlayer; check whether speech keeps
     going with the screen off – probably not, so say so).
  6. **🔄 Substitution drills:** one pattern, swapped words: "Ich möchte **ein Paket / einen
     Brief / ein Päckchen** schicken" – practises articles/cases at the same time. Data:
     `{pattern, slots: [{de, en}]}` in chunks.json.
  7. **Chunks repeat like cards:** after a sentence the learner taps "flüssig" (fluent) /
     "stockend" (halting) → FSRS schedule as for cards, own id space (`chunk::deck::n`).
  8. **🗣 step in 🎯 Heute lernen:** e.g. 5 sentences a day spoken out loud; spoken minutes
     count toward the streak.
  - **✅ CORRECTION – who checks what I said? (the learner's question, must be built in,
    not one-sided):**
    - **Fixed sentences (1, 3, 5, 6, 7):** the right answer is known. With 📝 Mitschrift on,
      compare the speech-recognition text with the target word by word (reuse/extend
      `checkDictation` in validation.js): ✅ words right, ❌ wrong/missing words highlighted,
      article/ending mistakes named ("einen Brief, nicht ein Brief – Akkusativ"). Free, no AI.
      Without Mitschrift: ▶ model then ▶ own recording, and the learner self-rates.
    - **Free sentences (2, 4):** nobody knows the answer in advance → AI check. Transcript
      (or typed text) → ✨ in-app AI (engine/ai.js, learner's own Gemini/Claude key) with a
      fixed prompt: corrected sentence, each mistake with a one-line rule + English, ✅ what
      was good, A2-level only, "richtig" if nothing is wrong. Without a key: "🤖 Frag Claude /
      ChatGPT / Gemini" links with the transcript + correction prompt (engine/lookup.js).
    - Mistakes found go to the **📕 Fehlerheft** (engine/mistakes.js), so they come back.
    - Be honest in the UI: speech recognition can mishear (and sometimes "fixes" what was
      said), and the check covers words/grammar, not accent. A word recognised correctly
      = pronunciation was understandable. For real pronunciation feedback: 📤 share a
      recording with a teacher / tandem partner.
    - Option: "✍️ erst tippen" – type the sentence, get it checked, then say it.
    - **Hint first, answer second** (research: prompts that make the learner fix it
      themselves help more than just showing the right form): on a mistake show a hint
      ("Prüf den Artikel von *Brief*" / "Verb an Position 2?"), let the learner try once
      more, then show the corrected sentence.
  - **Research-backed additions (web review 2026-10-14, agreed to go into the plan):**
    - **3× retelling, less time each round (Nation's 4/3/2):** in 💬 Erzähl mal, tell the same
      answer three times with a shrinking timer (e.g. 90 → 60 → 45 s) and record each;
      repetition under time pressure builds fluency. Fluency practice with known words is
      the most neglected part of most courses.
    - **30 s planning before speaking:** for free tasks (2, 4, 🎭 free mode) show the
      question + a few chunks for 30 s, then hide them and speak. Planning time improves
      what learners say.
    - **🎭 Freies Rollenspiel with the AI (optional, needs the learner's key):** after the
      fixed dialogue, the AI plays the clerk/doctor/waiter freely, A2 level, short turns,
      using the chapter's words; at the end a short correction list (hint-first, as above).
      Studies show chatbot practice raises confidence/willingness to speak, but AI can be
      inaccurate → a supplement, not a teacher.
    - **🌍 Wochenmission (real life):** one small real speaking task a week tied to the
      chapter ("Frag bei der Post, wie lange ein Paket nach Indien braucht"), tick it off,
      note what was hard → becomes a chunk to learn. Real communication = the "meaning-
      focused output" part of a balanced course; low-stakes steps reduce speaking anxiety.
  - **Optional, later (after using the plan for 1–2 weeks):**
    - **📈 Progress recording:** once a month record the same text (e.g. "Ein Paket für
      Oma"); play month 1 next to month 3.
    - **🔤 Difficult sounds:** first **hear** (which word did you hear: *schön / schon*,
      *müssen / Mus*, *ich / ach*, German r – research: listening training with several
      voices transfers to speaking), then say them. Use every German voice the phone has.
    - **🎓 DTZ link:** tag chunks for the DTZ Sprechen parts (sich vorstellen, über ein Bild
      / Erfahrungen sprechen, gemeinsam etwas planen).
  - Check on the phone: microphone permission, recording on Android Chrome, playback after
    the app is closed and opened again.

- [ ] **Old repo leftovers:** branch `claude/epic-meitner-f5b32y` in
  `anooppzz/deutschflashcards` couldn't be deleted by the agent (403). The learner can
  delete it on GitHub or leave it.
- [ ] **Old repo touched by mistake (2026-10-05):** a session worked in the legacy
  `anooppzz/deutschflashcards` first and merged its PR #1 there (Essen & Mengen + a der/die
  split in its single-file app). Nothing deploys from it, so it's harmless; revert it only
  if the learner wants the old repo back as it was.
- [ ] Idea, not requested yet: grammar text exists only in German and English (other app
  languages fall back to English).
- [ ] **To check on the learner's phone:** the Android back gesture inside the installed app
  and the card swipe (tested with simulated touch in headless Chrome only).
- [ ] **To check on the learner's phone:** 🎧 Hören speaks with the phone's German voice
  (headless Chrome has none), and 🤖 Frag Claude opens Claude with the question filled in
  (claude.ai/new?q=…; the question is also copied as a fallback).
- [ ] **Starting a new chat:** pick `deutschflashcards-personal` as the repository. Chats
  that still open in the old repo now find a `CLAUDE.md` there sending them here.
- [ ] **To check on the learner's phone:** 🎯 Heute lernen over a few days (does the new-word
  goal feel right? 10/day by default, "Ziel ändern" cycles 5/10/15/20), Satzbau chips are
  easy to tap, 📰 Lesen 🔊 Vorlesen with the phone's German voice.
- [ ] **Phase 3 – DTZ exam training** (the learner's exam is the **DTZ**, integration course;
  Goethe/other telc exams later as separate work). Done: step 1 Hören + Lesen (set 1),
  step 2 Schreiben (4 pairs), step 3 Sprechen. Next: more Hören/Lesen sets (2, 3 …), more
  Sprechen topics, results over time.
- [ ] **To check on the learner's phone – 🗣 Sprechen:** 🎙 recording (microphone permission
  prompt), the examiner/partner voices, 📝 Mitschrift with Google (Android Chrome stops
  listening after a pause – tap again, the text is appended).
- [ ] **To check on the learner's phone – 📥 KI-Eingang:** "📤 Teilen" opens Android's
  share sheet with the `.md` file (falls back to `.txt`, then plain text, then a download).
  First real round trip: export → Claude Code chat "Bitte den KI-Eingang einarbeiten".
- [ ] **To check on the learner's phone – 🔍 search lookup:** the real MyMemory and Wiktionary
  answers for a few missing words (both tested with fake services only – this environment
  can't reach either). If the 📖 box stays empty for common words, the parser in
  `engine/wiktionary.js` needs a look at a real page's wikitext.
- Idea for later (option B of the brainstorm, not requested): AI-suggested cards the
  learner ticks straight into a personal deck on the phone.
- [ ] **To check on the learner's phone – 🔒 key lock:** "👆 Auch mit Fingerabdruck" needs
  Android Chrome with Google Password Manager passkeys (WebAuthn PRF). If the phone says it
  can't, the password alone protects the key. Tested with Chrome's virtual authenticator.
- [ ] **To check on the learner's phone – 🤖 KI-Assistent:** tested only against fake
  Gemini/Claude servers in headless Chrome. First real question with the learner's own key
  (Gemini: aistudio.google.com/apikey; Claude: console.anthropic.com, small top-up + spend
  limit). If Gemini says the model doesn't exist or the free limit is used up, switch to the
  other Gemini model in the settings. Not built (optional): "Frag ChatGPT / Frag Gemini" links.
- [ ] **To check on the learner's phone:** ⏸ Pause / ▶ Weiter in 🎓 DTZ Hören and 📰 Lesen
  Vorlesen with the phone's German voice (tested with a simulated voice in headless Chrome),
  and that the page now scrolls to what a tab or button opens.
- [ ] **To check on the learner's phone – bottom bar (2026-10-14):** the bar stays above the
  phone's own gesture bar (safe-area padding), the ☰ Mehr sheet, the mode row swipes
  sideways, back gesture from each area returns to 🏠 Heute.
- [ ] **To check on the learner's phone – new search + Grammatik layout (2026-10-14):** the
  keyboard opens when the 🔍 layer opens (iPhones may need a second tap), the group chips
  scroll sideways with a finger, back gesture inside a grammar topic returns to its row.
- [ ] **To check on the learner's phone – 🧱 Sätze (2026-10-15):** microphone permission and
  🎙 recording on Android Chrome, ▶ Ich / 🔁 Vergleichen playback, recordings still there
  after closing and reopening the app, the A/B voices in "Dialog anhören".
- [ ] **To check on the learner's phone:** the "📲 App installieren" button (Android/Chrome) –
  headless Chrome never offers installation, so it is untested.
- The audit of 2026-10-01 is fully done (search, backup + PWA, Heute fällig, Formen
  trainer, Reverse articles, 12 grammar topics, ✏️ Üben, data cleanup, code tidying).

## Log

### 2026-12-11 – Goethe B1 nouns, batch 2: 🏘️ Wohnen & Haushalt (B1), 🩺 Gesundheit (B1)
- Asked by the learner ("next batch: Wohnen and Gesundheit"). Two new chapters (added
  2026-12-11, before 📚 Andere Quellen), all B1, source `Goethe-Wortliste B1`:
  - `b1-wohnen` 🏘️ **Wohnen & Haushalt (B1)** – 48 nouns: das Gebäude, das Grundstück, die
    Etage, das Treppenhaus, der Hof, die Wohngemeinschaft, der Mieter, die Umgebung, der Vorort,
    der Lärm, die Klingel, die Steckdose, die Mülltonne, die Müllabfuhr, der Fleck, die Schüssel …
  - `b1-gesundheit` 🩺 **Gesundheit (B1)** – 50 nouns: das Knie, die Schulter, die Haut, der
    Knochen, der Muskel, der Husten, der Schnupfen, die Erkältung, der Patient, die Salbe, die
    Spritze, das Pflaster, das Schmerzmittel, die Besserung, die Ernährung, die Drogerie, der
    Notruf, der Notausgang …
- Left out (already in the app under another word): das Erdgeschoß (das Erdgeschoss), der Lift
  (der Aufzug), der Korridor (der Flur), die Couch (das Sofa). Nothing linked.
- 📰 Lesen: "Ärger im Treppenhaus" and "Gute Besserung!".

| What | Where to find it |
|---|---|
| Wohnen nouns | 🃏 Lernen → 📚 Themen → 🏘️ Wohnen & Haushalt (B1) (also 🆕 on the start screen) |
| Gesundheit nouns | 🃏 Lernen → 📚 Themen → 🩺 Gesundheit (B1) |
| Reading texts | ☰ Mehr → 📰 Lesen → "Ärger im Treppenhaus", "Gute Besserung!" |

### 2026-12-11 – Goethe B1 nouns, batch 1: ⚖️ Ämter & Recht (B1), 🧰 Arbeit & Beruf (B1)
- Asked by the learner ("add the B1 nouns too, start with Ämter and Arbeit"). From the ~767 B1
  nouns not in the app, the authorities/law and work ones became **two new chapters**
  (added 2026-12-11, before 📚 Andere Quellen) instead of growing 📗 Goethe-Wortschatz:
  - `b1-aemter` ⚖️ **Ämter & Recht (B1)** – 68 nouns: das Amt, die Behörde, der Antrag, der
    Anspruch, die Unterlagen, die Urkunde, die Frist, die Gebühr, die Mahnung, die Überweisung,
    das Einschreiben, das Gesetz, die Pflicht, die Voraussetzung, der Strafzettel, der Anwalt,
    die Botschaft, die Integration, die Wahl, die Regierung, das Bundesland …
  - `b1-arbeit` 🧰 **Arbeit & Beruf (B1)** – 60 nouns: das Vorstellungsgespräch, die
    Arbeitserlaubnis, die Teilzeit/Vollzeit, die Überstunde, der Feierabend, der Abschluss, die
    Weiterbildung, der/die Auszubildende (Azubi in the note), die Abteilung, der Betriebsrat,
    die Gewerkschaft, der Streik, die Besprechung, die Kantine, der Handwerker, der Hausmeister …
- All B1, source `Goethe-Wortliste B1`, plurals from the list, male + female form in `sub`.
  Left out: das Formular (in the app), die Arbeitsstelle (= die Stelle, in the app),
  der Azubi (a note on der/die Auszubildende).
- 📰 Lesen: "Ein Brief vom Amt" and "Der erste Arbeitstag".
- `FlipCard.jsx`: the front's font size now shrinks for long words (460 / longest word, max
  32px) and can hyphenate (`lang="de"`, `hyphens: auto`) – "das Vorstellungsgespräch" made the
  card 414px wide on a 360px phone.

| What | Where to find it |
|---|---|
| Ämter nouns | 🃏 Lernen → 📚 Themen → ⚖️ Ämter & Recht (B1) (also 🆕 on the start screen) |
| Arbeit nouns | 🃏 Lernen → 📚 Themen → 🧰 Arbeit & Beruf (B1) |
| Reading texts | ☰ Mehr → 📰 Lesen → "Ein Brief vom Amt", "Der erste Arbeitstag" |

### 2026-12-11 – 📗 New chapter Goethe-Wortschatz: 128 A1/A2 nouns from the Goethe lists
- Asked by the learner ("add A1 and A2 nouns"). The Goethe A1 (Start Deutsch 1) and A2 word
  lists were compared with all decks: 50 A1 and 86 A2 nouns were missing (female -in forms
  whose male form exists already left out). Removed as near-duplicates of existing cards:
  der Ehemann / die Ehefrau (der (Ehe)Mann, die (Ehe)Frau), der Opa / die Oma (der Großvater,
  die Großmutter), die Kollegin, die Kundin (der Kollege, der Kunde), die Disko (die Disco),
  der Schirm (der Regenschirm). Nothing linked – none of the 128 existed.
- **New chapter 📗 Goethe-Wortschatz** (`goethe-wortschatz`, added 2026-12-11, before 📚 Andere
  Quellen): 128 noun cards (46 A1, 82 A2) ordered by topic – body & health, people, forms &
  phone, exam words, school & work, money & shopping, clothes, city & travel, free time,
  computer. Source `Goethe-Wortliste A1` / `Goethe-Wortliste A2` (source chips).
  Plurals as the Goethe lists give them.
- 📰 Lesen text "Ein schwieriger Dienstag" (doctor, pharmacy, voicemail, exam result).
- Still open: the **B1 list** has ~767 nouns not in the app (plus 37 A/CH variants) – to add
  in themed batches if the learner wants (see Pending).

| What | Where to find it |
|---|---|
| The 128 nouns | 🃏 Lernen → 📚 Themen → 📗 Goethe-Wortschatz (also 🆕 on the start screen) |
| Reading text | ☰ Mehr → 📰 Lesen → "Ein schwieriger Dienstag" |

### 2026-12-11 – 🌳 Verbfamilien: checked against the Goethe A1, A2 and B1 word lists (81 families)
- Asked by the learner. www.goethe.de was added to the cloud environment's allowed hosts (the
  learner approved it). Lists used: Start Deutsch 1 (A1), Goethe-Zertifikat A2 and B1
  Wortliste (PDFs, not stored in the repo). Verbs were read out of the PDFs by script
  (two-column layout, so a few may be missed).
- **Levels:** no family verb we call B1 is A2 at Goethe. About 35 we call A2 are only on
  Goethe's B1 list – kept as A2 (Menschen A2 / DTZ), not changed.
- **17 Goethe verbs added to existing families:** aus·tragen (A2), an·stellen, dar·stellen,
  erstellen, auf·nehmen, ein·nehmen, sich auf·halten, enthalten, aus·schließen, sich
  entschließen, überfahren, auf·führen, zu·gehen, unterlassen, ab·machen, fest·setzen,
  fest·stehen (B1).
- **14 new families:** finden, raten, reichen, dienen, brauchen, haben, wenden, heben, sorgen,
  fordern, schalten, tauschen, zeigen, fliegen (A1 list: ab·fliegen). 3 🎯 questions each.
- 47 new cards (13 A2, 34 B1), none in the app before. **Already in the app → linked**:
  finden, statt·finden, raten, beraten, erreichen, verdienen, brauchen, gebrauchen,
  verbrauchen, haben, vor·haben, an·haben, wenden, verwenden, zeigen, fliegen, abfliegen.
- A1 list: every other A1 prefix verb was already in a family. Pairs left as plain cards (only
  one prefix verb): benutzen, erklären, empfehlen, vermieten, anklicken, sich bedanken,
  sich beeilen, verreisen, verschieben, besitzen, eröffnen and ~25 B1 pairs.

| What | Where to find it |
|---|---|
| The 14 new families | ☰ Mehr → 🌳 Verbfamilien (at the end, after stecken) |
| The 17 added verbs | in their families (mostly under the B1 fold) |

### 2026-12-11 – 🌳 Verbfamilien: 32 families from the web check (67 in all)
- Asked by the learner ("add all of them" – the families found by searching the web for
  common prefix-verb families that the app didn't have yet). Appended at the end:
  zahlen, lassen, setzen, warten, stimmen, richten, arbeiten, laufen, denken, fragen, tragen,
  teilen, bieten, lesen, schlagen, bauen, schicken, füllen, fangen, treten, brechen, hängen,
  treffen, führen, fassen, wählen, kehren, drücken, spielen, essen, trinken, stecken.
  3 🎯 questions each (some contrast look-alikes: ausdrücken ≠ ausdrucken, erwarten ≠ warten).
- 128 new cards in the 🌳 Verbfamilien chapter (2 A1, 60 A2, 66 B1; new base cards: sich
  setzen, richten, bauen, füllen, führen, fassen, kehren, drücken, spielen, stecken). Each one
  checked against all decks first: none existed.
- **Already in the app → linked** (alsoCards): zahlen, bezahlen, lassen, übersetzen, warten,
  stimmen, ab·stimmen, ein·richten, arbeiten als/bei …, laufen, denken, fragen, tragen,
  übertragen, teilen, verteilen, bieten, an·bieten, lesen, vor·lesen, schlagen, vor·schlagen,
  auf·bauen, schicken, ab·schicken, aus·füllen, fangen, anfangen, treten, brechen, hängen,
  treffen, an·fassen, wählen, essen, trinken, verstecken.
- `families.test.js`: a family needs ≥ 2 prefix verbs now (was 3) – warten (erwarten,
  ab·warten) and bieten (an·bieten, verbieten) are real families with only two.
- Left out on purpose: beantragen (from der Antrag, not tragen), vergessen (not from essen).

| What | Where to find it |
|---|---|
| The 32 new families | ☰ Mehr → 🌳 Verbfamilien (at the end of the list, after werfen) |
| Their cards | 🃏 Lernen → 📚 Themen → 🌳 Verbfamilien, or "Lernen" on a family page |

### 2026-12-11 – 🌳 Verbfamilien: 12 more families (35 in all)
- Asked by the learner ("add all the missing families" – the candidates from the deck check).
  New: **melden** (an·, ab·, um·, sich krank·melden), **sagen** (ab·, zu·sagen · B1 an·sagen,
  versagen), **schlafen** (ein·, aus·schlafen, verschlafen · B1 durch·schlafen, überschlafen),
  **holen** (ab·holen, wiederholen, sich erholen · B1 nach·, ein·holen, überholen),
  **schließen** (ab·, auf·, zu·schließen, verschließen · B1 beschließen, an·schließen),
  **kennen** (erkennen, sich aus·kennen · B1 an·erkennen), **packen** (ein·, aus·,
  zusammen·packen · B1 verpacken, an·packen), **schauen** (an·, zu·, nach·schauen, sich
  um·schauen · B1 durchschauen), **räumen** (auf·, ein·, aus·, weg·räumen · B1 um·räumen),
  **leben** (erleben, zusammen·leben, sich ein·leben · B1 überleben), **passen** (auf·passen,
  verpassen, zusammen·passen · B1 sich an·passen), **werfen** (weg·, ein·werfen · B1 vor·,
  um·werfen). 3 🎯 questions each.
- 41 new cards in the 🌳 Verbfamilien chapter (23 A2, 18 B1; new base cards: sich melden,
  schauen, räumen). **Already in the app → linked** (alsoCards): anmelden, sagen, absagen,
  schlafen, einschlafen, holen, abholen, wiederholen, schließen, abschließen, verschließen,
  kennen, erkennen, packen, ein·packen, an·schauen, aufräumen, leben, erleben, zusammenleben,
  ein·leben (sich), passen, auf·passen, verpassen, werfen, weg·werfen.
- `families.js splitPrefix`: a dot in the front marks the split (an·erkennen = an + erkennen).
- Not made into families: kennen·lernen (kennen + lernen, no prefix), and verbs with only one
  prefix verb in the app (anbieten, vorschlagen, …).

| What | Where to find it |
|---|---|
| The new families | ☰ Mehr → 🌳 Verbfamilien (at the end of the list) |

### 2026-12-11 – 🌳 Verbfamilien: gehen, sprechen, rufen
- Asked by the learner. Three more families (now 23), each with 3 🎯 questions:
  - **gehen:** aus·gehen, weg·gehen, los·gehen, vorbei·gehen, kaputt·gehen, mit·gehen ·
    B1: um·gehen, vergehen, unter·gehen
  - **sprechen:** nach·sprechen, aus·sprechen, versprechen, besprechen, an·sprechen ·
    B1: entsprechen, widersprechen
  - **rufen:** an·rufen, zurück·rufen · B1: auf·rufen, ab·rufen, aus·rufen
- 16 new cards in the 🌳 Verbfamilien chapter (8 A2, 8 B1). **Already in the app → linked**
  (alsoCards): gehen, ausgehen, weggehen, sprechen, nach·sprechen, versprechen, rufen, anrufen.
- Checked the other decks for prefix verbs without a family; the candidates are listed in Pending.

| What | Where to find it |
|---|---|
| The new families | ☰ Mehr → 🌳 Verbfamilien → gehen / sprechen / rufen |

### 2026-12-10 – 🌳 Verbfamilien: base verbs and their prefix verbs
- Asked by the learner ("machen, zumachen, aufmachen; fallen, gefallen, einfallen …"). Their
  choices: own section in ☰ Mehr · 20 families · B1 verbs folded · new verbs in their own deck.
- **☰ Mehr → 🌳 Verbfamilien** (`src/modes/families/FamilyView.jsx`, data
  `src/data/families/verb-families.json`): the list of families; a family = base verb, then
  each prefix verb with the prefix coloured (orange = separable, green = inseparable),
  🟢 meaning you can guess / 🔴 learn as a new word, ⚠ when the Perfekt helper differs from
  the base verb's (computed from VERB_FORMS), a short tip (+ Dativ …), B1 verbs folded,
  🎯 3 questions per family, 📖 link to the rule. Tap a verb = its card (the same card as in
  its chapter). "🃏 Lernen" studies one family like a 📋 list (App.jsx `isCollection`).
- **Families:** machen, fallen, kommen, stehen, hören, nehmen, geben, stellen, ziehen, fahren,
  sehen, suchen, schreiben, halten, legen, steigen, bringen, zählen, kaufen, laden.
- **New chapter 🌳 Verbfamilien** (`verbfamilien`, added 2026-12-10, before 📚 Andere
  Quellen): 56 new verb cards (21 A1/A2, 35 B1) + `alsoCards` for the 81 family verbs that
  already existed (**already in the app → linked**, e.g. auf·machen, anmachen, ausmachen,
  aus·machen, gefallen, einfallen, bekommen, verstehen, bestellen, erfahren, erzählen …;
  the full list is the chapter's `alsoCards`). A test keeps alsoCards in step with the families.
  📰 Lesen text "Ein chaotischer Montag".
- **Grammar:** new topic `praefixverben` (Verben, after Trennbare Verben): prefix meanings
  (separable + inseparable), 🟢/🔴, haben oder sein, B1 um/über/wieder, 10 ✏️ Üben questions.
- **B1 level:** cards may now be `"level": "B1"` (filters.js, FlipCard tag in purple, Filter chip).
- Tests: `src/modes/families/families.test.js` (ids, prefix + separable marks, Perfekt, quiz
  format, chapter in sync).

| What | Where to find it |
|---|---|
| The families | ☰ Mehr → 🌳 Verbfamilien |
| One family as cards | 🌳 Verbfamilien → a family → 🃏 Lernen |
| All family verbs as cards | 🃏 Lernen → 📚 Themen → Weitere Themen → 🌳 Verbfamilien |
| The rule | 📖 Grammatik → Verben → Präfixverben (or 📖 in the family page) |

### 2026-12-09 – 👄 Pronunciation drills for Einheit 3–12
- Asked by the learner. New 🧱 Sätze sets `aussprache-3` … `aussprache-12`, so every Einheit (1–24)
  now has a 👄 drill. Own words and sentences from each chapter; the sounds were chosen by the agent
  (no Arbeitsbuch Aussprache pages available – swap them if the learner sends those pages), each one
  new, not repeating L1–2 or L13–24.

| Drill | Where to find it |
|---|---|
| pf und f | 🃏 Lernen → 🧱 Sätze (L3 · 🏞️ Natur & Tourismus) → 👄 Aussprache: pf und f |
| ei und ie | 🃏 Lernen → 🧱 Sätze (L4 · 🛒 Lebensmittel & Einkaufen) → 👄 Aussprache: ei und ie |
| au, eu und äu | 🃏 Lernen → 🧱 Sätze (L5 · 🧳 Tourismus 2) → 👄 Aussprache: au, eu und äu |
| trennbare Verben | 🃏 Lernen → 🧱 Sätze (L6 · 🎭 Veranstaltungen) → 👄 Aussprache: trennbare Verben |
| das leise e | 🃏 Lernen → 🧱 Sätze (L7 · 🏋️ Gesundheit & Fitness) → 👄 Aussprache: das leise e |
| ng und nk | 🃏 Lernen → 🧱 Sätze (L8 · 🚑 Unfall & Notfall) → 👄 Aussprache: ng und nk |
| Wortakzent in Komposita | 🃏 Lernen → 🧱 Sätze (L9 · 🏭 Arbeitsleben) → 👄 Aussprache: Wortakzent in Komposita |
| s, ss und ß | 🃏 Lernen → 🧱 Sätze (L10 · 🍽️ Im Restaurant) → 👄 Aussprache: s, ss und ß |
| neu einsetzen vor Vokalen | 🃏 Lernen → 🧱 Sätze (L11 · 🏢 Firma & Produkte) → 👄 Aussprache: neu einsetzen vor Vokalen |
| Zahlen deutlich sprechen | 🃏 Lernen → 🧱 Sätze (L12 · 🥗 Essen & Mengen) → 👄 Aussprache: Zahlen deutlich sprechen |

### 2026-12-09 – 🧱 Sätze: second set for Einheit 21 (berichten, beschreiben, zeigen)
- The learner asked for 🧱 Sätze for chapter 21. One set already existed (`staat-verwaltung`,
  "Ausweis, Karten und Polizei", added earlier today), so this is a second one for what it
  leaves out: `staat-verwaltung-bericht` 🕵️ "Berichten, beschreiben, zeigen" – the Kommunikation
  boxes (Wo waren Sie? Gibt es dafür Zeugen? Können Sie … näher beschreiben? Ich kann dazu nur
  sagen, dass … Daran kann ich mich nicht mehr erinnern.) and welcher/dieser/der da.
  12 sentences + dialogue "Als Zeuge bei der Polizei" (8 lines, B = learner), own sentences,
  every line with a `marked` stressed word (arrows from engine/melody.js).
- 📍 Where to find it: 🃏 Lernen → 🧱 Sätze with 🏛️ Staat & Verwaltung selected → "Berichten,
  beschreiben, zeigen" (next to "Ausweis, Karten und Polizei").
- Checked at 360/390px.

### 2026-12-09 – 🧱 Sätze sets for Einheit 3–12
- The learner asked for them. Einheit 4, 8, 9, 10 already had sets (einkaufen, arzt, arbeit,
  restaurant). Six new sets (own sentences from each chapter's words, 12 sentences + one dialogue,
  every line `marked` with stress + melody from `engine/melody.js`):
  `natur-ausflug` 🏞️ "Ausflug in die Natur" (E3, dialogue: Im Reisebüro) ·
  `tourismus-besichtigen` 🧳 "Sightseeing und Meinungen" (E5, dafür/dagegen/einverstanden;
  dialogue: Was machen wir heute?) · `veranstaltungen-verabreden` 🎭 "Sich verabreden" (E6,
  Vorschlag, Was hältst du von …?, Ermäßigung; dialogue: Eine Verabredung am Telefon) ·
  `gesundheit-fit` 💪 "Fit und gesund" (E7, montags/abends, An deiner Stelle …; dialogue: Was
  machst du für deine Gesundheit?) · `firma-produkte-sprechen` 🏭 "In der Firma: Meinung und
  Glückwünsche" (E11, Meiner Meinung nach, Ich bin froh, dass …, Herzlichen Glückwunsch; dialogue:
  Ein Rundgang durch die Werkstatt) · `essen-gewohnheiten` 🍽️ "Was isst du gern?" (E12, wenn …
  dann, preiswert, Komisch!; dialogue: Gäste zum Essen).
- 🔍 Fehler-Check: "An deiner Stelle würde ich mitkommen" was flagged (mitkommen → Wohin? → Akk.).
  "an … Stelle" is now never checked for Wo?/Wohin? (fixed phrase; "an die richtige Stelle legen"
  is right too). Test added.
- Every Einheit 1–24 chapter now has at least one 🧱 Sätze set. Checked at 360/390px.

| Set | In the app |
|---|---|
| all six | 🃏 Lernen → 🧱 Sätze, with the chapter selected (L3 Natur & Tourismus, L5 Tourismus 2, L6 Veranstaltungen, L7 Gesundheit & Fitness, L11 Firma & Produkte, L12 Essen & Mengen) – or "Alle … Sets zeigen" |

### 2026-12-09 – 👄 Pronunciation drills for Lektion 21–24
- New 🧱 Sätze sets `aussprache-21` … `aussprache-24` (own words and sentences, rules in de/en):
  z = ts (Staat & Verwaltung) · das r (Mobilität – not st/sp, the Einheit 2 drill has that) · ü und ö (Schule & Beruf) ·
  ich-Laut / ach-Laut (Arbeiten im Ausland). The sounds were chosen by the agent (common problems
  for English speakers, fitting each chapter's words) – the Arbeitsbuch Aussprache pages of
  L21–24 were not available; swap them if the learner sends those pages.

| Drill | Where to find it |
|---|---|
| z klingt wie ts | 🃏 Lernen → 🧱 Sätze (L21 · 🪪 Staat & Verwaltung) → 👄 Aussprache: z klingt wie ts |
| das r | 🃏 Lernen → 🧱 Sätze (L22 · 🚲 Mobilität) → 👄 Aussprache: das r |
| ü und ö | 🃏 Lernen → 🧱 Sätze (L23 · 🏫 Schule & Beruf) → 👄 Aussprache: ü und ö |
| ich-Laut und ach-Laut | 🃏 Lernen → 🧱 Sätze (L24 · ✈️ Ausland) → 👄 Aussprache: ich-Laut und ach-Laut |

### 2026-12-09 – 📌 Einheit 21: Grammatik aktiv lassen parts pinned
- The learner asked to add the Grammatik aktiv "Verb lassen" page: it was already in (2026-12-08,
  Kap. 66 · S. 154). Now 🏛️ Staat & Verwaltung's 📌 box also lists `lassen#drei-bedeutungen`
  and `lassen#erlauben`, next to the Menschen A2 "Verb lassen" box.
- 📍 Where to find it: 📖 Grammatik with 🏛️ Staat & Verwaltung selected → 📌 Zu diesem Kapitel →
  "Das Verb lassen: drei Bedeutungen" / "Etwas erlauben" (or Grammatik → Verben → Das Verb lassen).

### 2026-12-09 – 👄 Pronunciation drills for Einheit 1 and 2
- The learner asked for them. The photographed pages had no Aussprache box, so the sounds are
  our own choice, picked to fit the chapter words (not from the book – if the book's Arbeitsbuch
  trains other sounds for Einheit 1–2, swap them):
  - `aussprache-1` (🧸 Familie & Kindheit) **lange und kurze Vokale**: Opa – Onkel, Vater – Tante,
    Spiel – Witz, Staat – Stadt, + 5 sentences with the chapter's words.
  - `aussprache-2` (🪑 Einrichtung & Umzug) **st und sp** ("scht"/"schp" at the start of a word or
    word part, s-t in the middle/end): Stuhl, stellen, Spiegel, verstecken, Fenster, + 5 sentences.
- No `marked` lines (word drills, like L13–19). Fehler-Check false alarm on "Du stellst – er steht."
  (read as one clause) avoided by writing "Du stellst. Er steht."
- Checked at 360/390px.

| Drill | In the app |
|---|---|
| Lange und kurze Vokale | 🃏 Lernen → 🧱 Sätze (chapter L1 · 🧸 Familie & Kindheit) → 👄 Aussprache: lange und kurze Vokale |
| st und sp | 🃏 Lernen → 🧱 Sätze (chapter L2 · 🪑 Einrichtung & Umzug) → 👄 Aussprache: st und sp |

### 2026-12-09 – Einheit 1 + 2 grammar boxes (Menschen A2 S. 12, 14, 16, 18)
- From the learner's 4 photos (Einheit 1: S. 12 + 14, Einheit 2: S. 16 + 18). Compared with the
  app: both topics existed, so the book boxes went **into** them with `id` + 📗 `book` labels:
  - **Possessivartikel** (`possessivartikel`): new table **"Possessivartikel unser/euer/ihr/Ihr"**
    (`#unser-euer-ihr`, S. 14: wir/ihr/sie/Sie × Opa, Baby, Tante, Neffen) + bullets with own
    sentences and the eu(e)r- note; "Schritt 3" renamed to the book's **"Possessivartikel im
    Nominativ, Akkusativ und Dativ"** (`#nom-akk-dat`, S. 12 und 14) + a bullet list "Das ist –
    Siehst du? – mit" (one row per gender, like the book's Das ist/Siehst du/mit … columns).
  - **Wechselpräpositionen** (`wechselpraepositionen`): new table **"Wechselpräpositionen mit Dativ
    und Akkusativ"** (`#mit-dativ-und-akkusativ`, S. 16 und 18: definite **and** indefinite
    article, Tisch/Regal/Wand/Türen) + bullets "Auch so bei: an, neben, hinter, über, unter, in"
    (own Wohin/Wo pairs, zwischen zwei Türen, in dem = im, an dem = am). "Verbpaare" got `#verbpaare`.
  - **Reihenfolge angeben** (Kommunikation S. 14): the "Der Reihe nach erzählen" table in
    `konnektoren-adverbien` now carries the book title (`#reihenfolge`).
- 📌 `grammarTopics`: kindheit → possessivartikel#unser-euer-ihr, #nom-akk-dat,
  konnektoren-adverbien#reihenfolge; einrichtung → wechselpraepositionen#mit-dativ-und-akkusativ,
  #verbpaare.
- ✏️ Üben: possessivartikel +4 (euer, unsere, ihrem, meinen → 24), wechselpraepositionen +5
  (indefinite article and plural: eine, einem, die, den, die → 15).
- 🧱 Sätze from the Kommunikation boxes (own sentences, with `marked` stress + melody):
  🧸 `kindheit-erzaehlen` "Familiengeschichten erzählen" (über Berufe sprechen, Familiengeschichten
  erzählen, Reihenfolge angeben; dialogue "Ein altes Familienfoto") and 🪑 `einrichtung-tipps`
  "Einrichtungstipps geben" (nicht/nur …, sonst …, dann sieht man …, Vorsicht mit …; dialogue
  "Hilfe beim Umzug").
- No new cards: the pages have no word list (Opa, Baby, Tante, Neffe, Tisch, Regal, Wand, Tür are
  already cards). Learner's handwritten answers on the photos: all right (euer, mein, seine,
  seinem; den, ein, eine, die; the crossed-out den/ein/eine).
- Checked at 360/390px: no sideways scroll.

| Book box | In the app |
|---|---|
| E1 S. 12/14 Possessivartikel im Nominativ, Akkusativ und Dativ | 📖 Grammatik → Possessivartikel → Schritt 3 (📌 in L1 · 🧸 Familie & Kindheit) |
| E1 S. 14 Possessivartikel unser/euer/ihr/Ihr | 📖 Grammatik → Possessivartikel, 2nd box |
| E1 S. 14 Kommunikation: Berufe, Familiengeschichten | 🃏 Lernen → 🧱 Sätze → 🧸 Familiengeschichten erzählen |
| E1 S. 14 Reihenfolge angeben | 📖 Grammatik → deshalb, sonst, dann, danach → Reihenfolge angeben |
| E2 S. 16/18 Wechselpräpositionen mit Dativ und Akkusativ | 📖 Grammatik → Wechselpräpositionen, 2nd box (📌 in L2 · 🪑 Einrichtung & Umzug) |
| E2 S. 18 Einrichtungstipps geben | 🃏 Lernen → 🧱 Sätze → 🪑 Einrichtungstipps geben |

### 2026-12-09 – 🧱 Sätze sets for Lektion 20–24
- Five new sets (own sentences from each chapter's words, ~12 sentences + one dialogue, every line
  with a hand-picked stressed word in `marked`):
  `buecher-presse` 📚 "Über Bücher sprechen" (dialogue: In der Buchhandlung) ·
  `staat-verwaltung` 🪪 "Ausweis, Karten und Polizei" (Bei der Polizei) ·
  `mobilitaet` 🚲 "Online anmelden und unterwegs" (Carsharing) ·
  `schule-beruf` 🏫 "Schule, Ausbildung und Bewerbung" (Pläne nach dem Kurs) ·
  `ausland` ✈️ "Im Ausland arbeiten" (Am Flughafen).
- 🔍 Fehler-Check, three false alarms on the new sentences fixed (tests added): n-Deklination
  (für meinen Neffen / den Polizisten = singular), Perfekt with a second infinitive (Ich habe die
  Karte sperren lassen – lassen/müssen/können … stay infinitives), and an unknown participle at the
  end of a clause (… in unsere Wohnung eingebrochen) is no longer guessed as Wo? → Dativ.
- Still open from the L20–24 follow-ups: 👄 pronunciation drills for L21–24.

### 2026-12-09 – Grammatik aktiv Kap. 20 (welcher/dieser) for Einheit 21
- The learner sent Grammatik aktiv S. 52 ("Welcher? – Dieser! Artikel: interrogativ und
  demonstrativ") plus Menschen A2 S. 116 and 118 (Einheit 21 grammar boxes, already in the app).
- Topic `welcher-dieser` got three new parts after the Dativ table: a table
  "Artikel: interrogativ und demonstrativ (Grammatik aktiv, Kap. 20)" (id
  `artikel-interrogativ-demonstrativ`: dieser + noun in Nom/Akk/Dat for m/n/f/Pl, incl. diesen
  Leute**n**), bullets "Die Endung kommt vom Artikel" (id `endung-wie-artikel`) and a ⚠ warning
  (mit diesen Leuten ✅ vs mit denen Leuten ❌). Own example sentences; the book's exercises not copied.
- 6 new ✏️ Üben questions (16 now). Chapter `staat-verwaltung` → 📌 shows the new table.
- Fixed `book` labels: the Einheit 21 sections (3 welcher-dieser tables + "Verb lassen") said
  "S. 52" (the Grammatik aktiv page); the photos show Menschen A2 S. 116 and 118.
- Learner's own answers on the photos (S. 52 ex. 1 + 2, S. 116 box): all correct.
- No new cards (grammar page, no word list).
- 📍 Where to find it: Grammatik aktiv S. 52 table → 📖 Grammatik → "Welcher? – Dieser. / Der da."
  → "Artikel: interrogativ und demonstrativ" (also 📌 in 🏛️ Staat & Verwaltung; 🔍 "interrogativ").
- Checked at 360/390px.

### 2026-12-09 – 🧱 Sätze single sentences: the stressed word too
- The 173 single sentences of the 15 🧱 Sätze sets got a hand-picked `marked` line (one stressed
  word per sentence, arrows from the rules), like the dialogues. Every line of the 15 sets now has one (the L13–19 👄 word drills have none – they train other sounds).
  New 🧱 sentences should get a `marked` line too.

### 2026-12-09 – 🧱 Sätze dialogues: the stressed word (Satzakzent) in every line
- All 129 dialogue lines of the 15 🧱 Sätze sets (16 dialogues) got a hand-picked `marked` line:
  one stressed word per sentence (the new / important word), shown in orange. The arrows in
  `marked` come from `engine/melody.js`, so they always agree with the rules (test).
- Display: the stress always shows; the arrows only with 🎵 Satzmelodie on. In a 👄 drill
  (`kind: "aussprache"`) both always show, as before. Arrows in marked lines are blue like elsewhere.
- Checked at 360/390px. (The single sentences followed the same day.)

### 2026-12-09 – 🎵 Satzmelodie switch: automatic ↘ ↗ → on example sentences
- The learner asked for melody arrows on all sentences, switch off by default.
- `engine/melody.js`: arrows from punctuation – `.`/`!` → ↘; `?` → ↘ for W-questions (also
  "Und wo …", "Mit wem …", after a short lead-in like "Entschuldigung, …"), else ↗ ("Wie bitte?"
  ↗); a comma in the middle → →. Skips dates (3. Mai), abbreviations (z. B.), 1,50, "...".
  The setting: `STORAGE_KEYS.MELODY` ("on"/"off", in backups), `useMelodyOn`/`setMelodyOn`.
- Shown (when on) on: card back examples (FlipCard), 🧱 Sätze lines, 📰 Lesen paragraphs (marks
  of the whole paragraph, cut per segment), grammar BEISPIELE. Hand-`marked` drill lines show
  their own marks as before. The stressed word stays hand-made (🧱 Sätze `marked` only).
- Switch: ☰ Mehr → "🎵 Satzmelodie: an/aus", plus a "🎵 Melodie an/aus" button in 📰 Lesen and
  in a 🧱 Sätze set (same setting).
- `engine/melody.test.js`: the rules, and that they agree with every hand-marked line of
  👄 aussprache-20. Checked at 360/390px (Lesen, card back): no sideways scroll.

### 2026-12-09 – 👄 Satzmelodie und Satzakzent (Arbeitsbuch Modul 7, S. 161)
- The learner sent the Arbeitsbuch page "Training: Aussprache – Satzmelodie, Satzakzent" and
  asked what the rule means (explained in chat; their answers were right except "Nein." → ↘).
- New 👄 set `aussprache-20` in 🧱 Sätze (chapter 📙 Bücher & Presse, Einheit 20): the rule
  (↘ Aussagen/W-Fragen/Ausrufe, ↗ Ja/Nein-Fragen/Nachfragen, → the sentence goes on, stressed
  word), 12 own sentences and a 6-line dialogue "Was liest du gerade?".
- New optional `marked` field on a 🧱 Sätze line: the sentence with ↘ ↗ → and the stressed word
  in `**…**`. It is shown instead of `de`; 🔊 still speaks `de`, and recordings keep their id.
  `chunks.test.js` checks that `marked` minus the marks equals `de`, ends in ↘/↗ and has a
  stressed word.
- Melody marks on more sentences: built the same day (next entry, 🎵 Satzmelodie switch).

### 2026-12-08 – KI-Eingang 2026-12-08 (12 searched words)
- Per-entry result in `docs/ai-inbox/done/ki-eingang-2026-12-08.md`. 11 new cards
  (source "KI-Eingang · 2026-12-08"): der Dichter, die Buchhandlung (📙 Bücher & Presse),
  die Einweihung (🪑 Einrichtung & Umzug), das Kaufhaus, eifersüchtig, die Verhütung, das Gewehr,
  schießen, einsam, der Tausch, die Veränderung (📥 Aus dem KI-Eingang). Left out: Wand (in the app
  since Einheit 2). Verhütung and Gewehr are above A2, taken because the learner asked.
- 🔍 Fehler-Check: "dichter" is never a noun (dichter Nebel); adjectives with a fixed preposition
  (eifersüchtig/stolz/froh … auf/über/an) skip the Wo?/Wohin? check. Tests added.
- Reminder set for the learner: 2026-12-09 18:00 Berlin – send the Einheit 1–2 grammar pages.

| Entry | In the app |
|---|---|
| Dichter, Buchhandlung | 🃏 Lernen → 📚 Themen → 📙 Bücher & Presse |
| Einweihung | 🃏 Lernen → 📚 Themen → 🪑 Einrichtung & Umzug |
| the other 8 | 🃏 Lernen → 📚 Themen → 📥 Aus dem KI-Eingang |

### 2026-12-08 – Einheit 1 + 2 Lernwortschatz: new chapters 🧸 Familie & Kindheit, 🪑 Einrichtung & Umzug
- The learner thought Einheit 1–2 were already in the app; they were not (chapters started at
  Einheit 3). From photos of both Lernwortschatz pages, every word searched in all decks.
- **`kindheit` "Familie & Kindheit"** (`added` 2026-12-08, before Einheit 3): 32 new cards –
  Cousin, Cousine, Neffe, Nichte, Onkel, Tante, Schwiegervater/-mutter/-sohn/-tochter (plurals
  ours, the page has none), der/die Jugendliche, Puppe, Spiel, Witz, klettern, übernachten,
  verrückt, früher, Anfang (am Anfang in the note), Ende (am Ende), Mannschaft, Pfeffer, Punkt,
  Schluss, Zigarette, auf·machen, auf·passen, klappen, passieren, einfach, geschlossen, kompliziert.
  Already in the app → linked (`alsoCards`): die Geschichte, die Sache, sammeln (KI-Eingang),
  streiten (sich) (Einheit 11), verkaufen (Andere Quellen), zeichnen (E13), der Satz (E8),
  das Studium (E23), rufen + wachsen (🎵 Irregular), fleißig (E13), zuerst + zum Schluss (⭐).
- **`einrichtung` "Einrichtung & Umzug"**: 23 new cards – Ding, Ecke (in der Ecke in the note),
  Fernsehgerät (A/CH: der Fernseher), Gegenstand, Herd, Kissen (A: der Polster), Raum, Regal,
  Schreibtisch (CH auch: das Pult), Spiegel, Tür, Vorhang, Wand, Werkzeug, ein·richten, stellen,
  dunkel, hell, Heft, Souvenir, diskutieren, verstecken, vorsichtig ("vorsichtig sein mit" in the
  note). Linked: der Fernseher (Hotel), hängen, liegen, stehen (🎵), legen (E14), renovieren
  (Andere Quellen), schwer (Möbel), sonst (⭐), der Kühlschrank (Essen), die Blume (Haus) – the last
  two from the page's word maps. The A/CH Perfekt variants (ist gestanden/gelegen/gehangen,
  CH ist gehängt) were added to the notes of the 🎵 cards.
- 📰 Lesen: "Sommer bei Tante und Onkel" and "Die neue Wohnung".
- 🔍 Fehler-Check: now that *der Anfang* is a card, "Ich erinnere mich an den Anfang" was
  flagged (Anfang is a time word → Dativ). Verbs with a fixed preposition (erinnern an, denken
  an …) are now checked before time words; test added.
- Learner's handwritten translations: all fine except **Pfeffer = pepper** (not referee; the
  referee is der Schiedsrichter, a whistle die Pfeife). Unsure readings: none.
- No `grammarTopics` yet: the grammar boxes of Einheit 1–2 are not photographed (see Pending).

| Book box | In the app |
|---|---|
| Einheit 1 Lernwortschatz (Familie, Kindheit und Jugend, Weitere wichtige Wörter) | 🃏 Lernen → 📚 Themen → L1 · 🧸 Familie & Kindheit (+ 📰 Lesen "Sommer bei Tante und Onkel") |
| Einheit 2 Lernwortschatz (Einrichtung und Umzug, Weitere wichtige Wörter, word maps) | 🃏 Lernen → 📚 Themen → L2 · 🪑 Einrichtung & Umzug (+ 📰 Lesen "Die neue Wohnung") |

### 2026-12-08 – Das Verb lassen (Grammatik aktiv Kap. 66, S. 154)
- From a photo of Grammatik aktiv p. 154 ("Leben und leben lassen – Das Verb lassen", marked
  B1; kept A2 because Menschen A2 Einheit 21 teaches lassen). The topic `lassen` existed but
  only covered "etwas machen lassen". Added to it:
  - New title "Das Verb lassen" (en: leave, let, have done); 🧭 intro names the three meanings.
  - Table **"Das Verb lassen: drei Bedeutungen"** (`#drei-bedeutungen`, 📗 Kap. 66 · S. 154):
    nicht mitnehmen (Perfekt **gelassen**) · (nicht) erlauben + Infinitiv · nicht selbst machen
    + Infinitiv (both Perfekt with **lassen** at the end). Own example sentences, not the book's.
  - Points **"Etwas erlauben: lassen statt erlauben"** (`#erlauben`): erlauben + Dativ + zu ↔
    lassen + Akkusativ + Infinitiv ohne zu (the book's Übung 2 idea, own sentences).
  - The Perfekt bullet now says when gelassen and when lassen; new ⚠ warning (no zu after
    lassen; no gelassen with an infinitive).
  - ✏️ Üben +3 (13): erlauben without zu, Akkusativ after lassen, Perfekt "gehen lassen".
- No new cards (no word list on the page; `lassen` is already in 🎵 Irregular and Einheit 21).
  Checked at 360/390px: the three-column table fits.

| Book box | In the app |
|---|---|
| Grammatik aktiv Kap. 66 table (nicht mitnehmen / erlauben / nicht selbst machen) | 📖 Grammatik → Verben → Das Verb lassen → "Das Verb lassen: drei Bedeutungen" |
| Übung 1–2 (Nicht mitnehmen, Etwas erlauben) | same topic → "Etwas erlauben: lassen statt erlauben" + ✏️ Üben |

### 2026-12-03 – 🔍 Search: recent searches and suggestions

The learner asked for search history or suggestions when the search opens. Before
anything is typed, the search layer now shows (`modes/search/SearchStart.jsx`, logic in
`engine/searchHistory.js`):

- **🕘 Zuletzt gesucht** – the last 8 searches, newest first; tap = search again, × = forget
  one, "Alle löschen". A search is remembered on Enter, when a card/topic/chapter is opened
  from the results, or when the search is closed with ≥ 2 letters typed. The same word in
  another spelling (wohnung / Wohnung / ue for ü) counts once. Stored under
  `searchHistory:v1` (in STORAGE_KEYS, so it is in the backup).
- **💡 Vorschläge** – up to 4 words from the 📕 Fehlerheft (tap = search the word) and up to
  3 grammar topics that are 📅 due (tap = open the topic). With neither, starting points:
  Dativ, Perfekt, weil, Adjektivendungen, Wohnung, trotzdem (a test checks each finds something).

Checked at 360/390px (no sideways scroll); tests in `engine/searchHistory.test.js`.

### 2026-12-02 – Lektion 20–24: five new chapters, grammar, Lesen texts

The learner asked to add Lektion 20 to the end of the book. Source: the Lernwortschatz
pages in the Arbeitsbuch (pp. 65, 71, 83, 89, 95), the Bildlexikon strips and the
Grammatik boxes in the Kursbuch (pp. 48, 52, 60, 64, 68). All example sentences and texts
were written by the agent.

- **Chapters** (`added` 2026-12-02, source "Menschen A2 · Einheit N"): 📙 Bücher & Presse
  (L20, 24 cards), 🏛️ Staat & Verwaltung (L21, 27), 🚲 Mobilität & Online (L22, 32),
  🏫 Schule & Beruf (L23, 32), ✈️ Arbeiten im Ausland (L24, 20) = 135 new cards, with picture
  words that aren't in the word list (Kundenkarte, einloggen, Benutzername, Sonderzeichen,
  ausdrucken, Universität, Studium, Lebenslauf, Schulabschluss).
- **Already in the app → linked (`alsoCards`):** L20 die Geschichte, der Krimi, die
  Zeitschrift, die Zeitung, der/die Verwandte, weinen, überhaupt nicht, sicher (Sicher!) ·
  L21 der Führerschein, die Kreditkarte, das Schloss, abschließen, stehlen, brennen, lassen,
  schneiden, waschen · L22 anmelden, die Verbindung, zurückfahren, klar, vor·stellen (sich) ·
  L23 die Schule, die Prüfung, die Ausbildung, das Semester, bewerben, die Laune, genug ·
  L24 die Grenze, die Ankunft, der Anschluss, verlängern, verabreden (sich).
- **Book sub-phrases** went into the head card's note, not their own card: ehrlich gesagt,
  Das stört mich., Das habe ich vor., genug haben, unterwegs sein, einen Pass verlängern.
- **Existing cards given the book's second meaning** (ids unchanged): abschließen + "to
  lock", das Schloss + "lock", lassen (Irregular) + "to have sth done" and the new topic.
- **Grammar:** new topics `welcher-dieser` (Welcher? – Dieser. / Der da., L21),
  `lassen` (etwas machen lassen, L21) and `relativsatz` (Relativpronomen und Relativsatz,
  L23), each with ✏️ 10 questions. New sections: Präteritum → `modalverben-praeteritum`
  (L20) and `alle-verben` (sagen, kommen, geben, finden, sehen, L24); Nebensätze →
  `bis-seit` (L22). 📌 grammarTopics set for all five chapters. words.json: seitdem (new),
  seit and bis as connectors. The new topics are in the ratchet test's DONE list.
- **📰 Lesen:** one text per chapter (Mia liest, Ein Einbruch, Ohne eigenes Auto, Jonas
  sucht seinen Weg, Zwei Jahre in Kanada).
- **✍️ Text prüfen fix:** "Als Kind …" was read as an *als*-clause with the verb missing at
  the end. Now *als* + a noun without an article is not treated as a clause (test added).
- Unsure reading: L21 "Hammer der, -" – the scan shows no umlaut mark; the card uses the
  correct plural *Hämmer* (Pl. ¨-).
- Checked: tests, lint, build; all 38 grammar topics at 360 and 390px, the Ein Einbruch
  text at 360px. Not done: 🧱 Sätze sets and 👄 pronunciation drills for L20–24.

| Book | App place |
|---|---|
| L20 Lernwortschatz (AB p. 65) | 🃏 Lernen → 📚 Themen → 📙 Bücher & Presse |
| L20 Modalverben: Präteritum (KB p. 48) | 📖 Grammatik → Präteritum → "Modalverben: Präteritum" |
| L21 Lernwortschatz (AB p. 71) | 📚 Themen → 🏛️ Staat & Verwaltung |
| L21 Frageartikel welch- / dieser, der (KB p. 52) | 📖 Grammatik → "Welcher? – Dieser. / Der da." |
| L21 Verb lassen (KB p. 52) | 📖 Grammatik → "Verb lassen: etwas machen lassen" |
| L22 Lernwortschatz (AB p. 83) | 📚 Themen → 🚲 Mobilität & Online |
| L22 Konjunktionen bis, seit(dem) (KB p. 60) | 📖 Grammatik → Nebensätze → "Konjunktionen bis, seit(dem)" |
| L23 Lernwortschatz (AB p. 89) | 📚 Themen → 🏫 Schule & Beruf |
| L23 Relativpronomen und Relativsatz (KB p. 64) | 📖 Grammatik → "Relativsätze" |
| L24 Lernwortschatz (AB p. 95) | 📚 Themen → ✈️ Arbeiten im Ausland |
| L24 Präteritum (KB p. 68) | 📖 Grammatik → Präteritum → "Präteritum: regelmäßige und unregelmäßige Verben" |
| Texts for each chapter | ☰ Mehr → 📰 Lesen |

### 2026-12-02 – Handover notes for the next session

Added the "Handover" section above (state, local-only files, open ideas, Bun setup).
Docs only.

### 2026-12-02 – 👄 Pronunciation drills for Lektion 14–19

The learner tried the L13 drill and asked for the rest. New 🧱 Sätze sets
`aussprache-14` … `aussprache-19` (own sentences): passive sentence stress, letter words,
consonant clusters, final b/d/g, h, stress in borrowed words.

### 2026-12-02 – 📚 Themen shows the textbook Lektion

The learner couldn't tell which topic was Lektion 13. The picker now has a
"📗 MENSCHEN A2 · LEKTION 3–19" group, sorted by Lektion, with "L13 · …" on each chapter,
then "WEITERE THEMEN". A single selected chapter shows its number in the summary row too.
The number comes from the cards' "Menschen A2 · Einheit N" source (`LESSON_BY_KEY`).
The older chapters have no source, so they get no number.

### 2026-11-30 – 👄 Pronunciation drill, first chapter (-ig / -lich, Lektion 13)
- New set `aussprache-13` in 🧱 Sätze (Sprachen lernen): rule box, 14 words/sentences,
  listen / slow / record / compare as in other sets. `kind: "aussprache"` + `rules` are new
  (ChunkView, chunks.test, CLAUDE.md). Words and sentences written by the agent.
- Checked at 360px. Not checked: how the phone's German voice pronounces -ig.

### 2026-11-30 – ✍️ Text prüfen: "deutsche Lieder" no longer flagged
- Cause: the card *der/die Deutsche* made every lowercase "deutsche" a noun unless an
  article stood before it.
- Fix (`engine/textCheck.js`): a noun made from an adjective (der/die …e) directly before a
  capitalised word is read as the adjective. Test added.
- Limit: "viele deutsche Suppe lieben" (the person, then an object) is now not flagged.

### 2026-11-30 – 🧱 Sätze for Sprachen lernen and Kultur
- Two new sets in `speaking/chunks.json`, each 11 sentences + one dialogue: 🔤 "Über das
  Sprachenlernen sprechen" and 🎭 "Ausgehen: vorschlagen und überzeugen" (based on the
  Kommunikation themes of Menschen A2 L13 and L19; sentences written by the agent).
- Open: ✍️ Text prüfen flags "deutsche" in "wenn ich deutsche Lieder höre" as a noun that
  needs a capital (false alarm). The sentence was reworded; the checker is unchanged.

### 2026-11-30 – Lektion 13–19: missing picture words, links, Woher? table (Menschen A2.2)
- Checked the Lernwortschatz pages (Arbeitsbuch) and the Bildlexikon (Kursbuch) of
  Lektion 13–19 against the app.
- 25 new cards (Bildlexikon words that were nowhere in the app).
- 17 existing cards linked with `alsoCards`: Zeitschrift, Fehler, Lied, Film (Sprachen
  lernen); denken, Post, Adresse, Briefumschlag, Postkarte (Post & Pakete); Schwimmbad, Bar,
  Restaurant (Hotel 2); Wagen, Motorrad (Unterwegs); sprechen (Wetter & Klima); Konzert,
  Vortrag (Kultur).
- Grammar: new section `praep-ort#woher` (S. 44); 📌 `grammarTopics` for Sprachen lernen,
  Post & Pakete, Medien, Kultur.
- Example sentences and meanings of the new cards are written by the agent, not from the book.

| 📍 Book | App |
|---|---|
| L13 Bildlexikon | 🔤 Sprachen lernen |
| L14 Bildlexikon | 📦 Post & Pakete |
| L15 Fernbedienung | Medien |
| L16 Sauna | Hotel 2 |
| L17 Schiff, Kfz-Werkstatt | Unterwegs |
| L18 Hoch, Tief, Frost, Hagel | Wetter & Klima |
| L19 Veranstaltungen | 🎭 Kultur |
| L19 Woher? box | 📖 Grammatik → Woher? Wo? Wohin? |

### 2026-11-30 – alsoCards works for every deck; Kultur now links nennen, unternehmen, weggehen
- The learner noticed `nennen`, `unternehmen`, `weggehen` (and others) were missing from 🎭 Kultur. I had
  left them out because `alsoCards` only knew chapter cards. Now `alsoCardsOf` (data/index.js) resolves ids
  from every deck (🎵 Irregular, inseparable, haushalt, verkehr, kleidung too); Karten mode
  (modes/cards/deckViews.js `alsoShape`) and the other modes (App.jsx) show them with the 🔗 badge.
- Kultur `alsoCards`: der Club, weggehen, unternehmen, nennen (the only words of the page that exist
  elsewhere – I searched irregular/inseparable by `infinitiv` too). No copies; progress is shared.
- CLAUDE.md rule 6 rewritten: search all decks, link instead of skipping or copying, report every link.
  New test `crossChapterDupes.test.js` fails on a new cross-deck duplicate (31 old ones are in KNOWN).

### 2026-11-30 – Ignore the local textbook PDFs
- `.gitignore`: added `Menschen/` (textbook PDFs on the learner's computer; the repo is
  public, so they must never be committed). No app change.
- Local checks not run: Node.js isn't installed on that computer; the Actions run
  (tests + build) covers it.

### 2026-11-30 – Einheit 19 Lernwortschatz (Menschen A2, S. 157)
- **New chapter `kultur`** "Kultur" 🎭 (`added` 2026-11-30 → 🆕 banner), 27 cards: der Beginn, das Publikum,
  der Spaziergang, die Vorstellung, die Liebe; eröffnen, verlängern, verpassen, überzeugen, lohnen (sich),
  probieren, recht haben, versuchen, ab·stimmen, neugierig sein, wahr sein; ausgezeichnet, beliebt,
  klassisch, kostenlos (A: gratis), kulturell, negativ, positiv; Na ja., Schon gut., Unsinn!
- Already in the app: der Club (Tourismus 2) → `alsoCards`; weggehen, unternehmen, nennen are in 🎵 Irregular
  (not linkable as `alsoCards`, same as in Einheit 18). The book's dictionary box (ausgezeichnet, Syn.: klasse,
  prima, toll) is in that card's note. Picture captions were not made into cards.
- Unsure: `abstimmen` has no forms on the page – I used "hat abgestimmt" (separable). `Beginn`/`Liebe` shown
  with "kein Plural" (the page gives none). No grammar photo yet, so no `grammarTopics`.
- 📰 Lesen "Ein Abend im Club".

| Book box | In the app |
|---|---|
| Lernwortschatz Einheit 19 | 🃏 Lernen → 📚 Themen → 🎭 Kultur |
| weggehen / unternehmen / nennen | 🎵 Irregular (already there) |
| Lesetext | ☰ Mehr → 📰 Lesen → Ein Abend im Club |

### 2026-11-25 – KI-Eingang 2026-11-25: 16 new cards
- 18 searched words → 16 new cards (Geschichte ×2 and Gasanschlüsse/anschlüsse merged; plötzlich was
  already there). Into chapters: die Reifenpanne (Unterwegs), die Wüste (Wetter & Klima), das Pferd
  (Natur & Tourismus), die Vorbereitung (Essen & Mengen), verkleiden (sich) (Jahr & Feste). New chapter
  📥 `ki-eingang` "Aus dem KI-Eingang" (added 2026-11-25): Zutritt, Geschichte, bewerten, Träne, weinen,
  Sache, Ablauf, auf·bauen, sammeln, Anschluss. Wrong automatic translations corrected
  (Plötzlich, Ablauf, Sammeln …). Report archived in `docs/ai-inbox/done/ki-eingang-2026-11-25.md`.

| Where | In the app |
|---|---|
| 10 words | 🃏 Lernen → 📚 Themen → 📥 Aus dem KI-Eingang |
| Reifenpanne / Wüste / Pferd / Vorbereitung / verkleiden | Unterwegs / Wetter & Klima / Natur & Tourismus / Essen & Mengen / Jahr & Feste |

### 2026-11-25 – Streak bar showed yesterday's count (37/10)
- The learner's screenshot: "37/10 heute" on a new day. The saved streak data only rolled over to
  the new day with the first answer, and the bar showed the saved `count` regardless of its date.
- Fix: `engine/streak.js effectiveCount` – the bar shows 0 unless the saved data is from today; the
  app also re-renders when it comes back to the front (visibilitychange), so a day that changes while
  it stays open is handled. The streak itself was already right (`effectiveStreakDisplay`).
  Test `engine/streak.test.js`; reproduced and checked in Chromium (37/10 → 0/10).

### 2026-11-24 – Einheit 18 Grammatik + Kommunikation (Menschen A2 S. 100–102)
- **`verben-praeposition`** gets the book's boxes (each with `id` + 📗 `book`): "Verben mit Präpositionen"
  (mit Akkusativ / mit Dativ, auch so: Lust haben auf, sprechen mit/über, träumen von …), "Fragen und
  Präpositionaladverbien" for Sachen (wo(r)-/da(r)-, auch so: womit/damit, wovon/davon) and Personen
  (Auf wen …? Auf ihn/sie), and the S. 100 box "Und worauf freuen Sie sich?". Common-verbs table +
  Lust haben auf, zufrieden sein mit. +7 Üben (17).
- **`komparativ-superlativ`** section `wetter-vergleichen`: the Kommunikation sentences with "nicht
  niedriger als", "sonst wärmer als heute", normalerweise.
- Chapter `wetter-klima`: `grammarTopics` now names those four sections; +6 cards (stürmisch, der
  Niederschlag, der Schauer, zurzeit, der Westwind, der Ostwind); `alsoCards` + der Wind, windig, regnen,
  schneien, durchschnittlich, sonst. 🧱 Sätze set `wetter-klima-sprechen` ("über das Wetter sprechen").
- Unsure reading: "Auf ihn/-/sie." in the book (the middle "-" is unclear) – written "auf ihn / sie".
- The sentence-completion exercise (S. 99/100 Übung b) was not copied; the page numbers are read from
  the photos (grammar box S. 102, Kommunikation S. 101/102, Übung 4 S. 100).

| Book box | In the app |
|---|---|
| Grammatik: Verben mit Präpositionen (S. 102) | 📖 Grammatik → Verben mit Präposition → first box (📌 under Wetter & Klima) |
| Fragen und Präpositionaladverbien | same topic, "Sachen" and "Personen" tables |
| Und worauf freuen Sie sich? (S. 100) | same topic, last of the new boxes |
| Kommunikation: über das Wetter sprechen | 🧱 Sätze → Über das Wetter sprechen; 📖 Vergleich → "Über das Wetter sprechen" |

### 2026-11-24 – Einheit 18 Lernwortschatz (Menschen A2, S. 145)
- **New chapter `wetter-klima`** "Wetter & Klima" 🌡️ (`added` 2026-11-24 → 🆕 banner), 28 cards:
  das Gebiet, die Hauptstadt, Hitze, Jahreszeit, Kälte, der Kontinent, die Temperatur, Trockenheit,
  der Tropfen, Regentropfen, die Wärme, das Gegenteil; eisig, feucht, heiß, hoch, niedrig, trocken,
  typisch, mittler-; Lust haben (auf), träumen (von), treffen (sich) (mit), zufrieden sein (mit);
  weit, normalerweise, Im Gegenteil!, Quatsch!. The book's TIPP "Nomen und Adjektiv zusammen"
  (die Hitze – heiß, die Kälte – kalt) is in the notes of those cards.
- Already in the app → `alsoCards`: essen::das Eis (english now "ice cream; ice"),
  tourismus2::ärgern (sich) / freuen (sich) / interessieren (sich), meintag::denken (note now
  "denken an + Akk."). `sprechen über/mit` and `treffen` are in 🎵 Irregular (not linkable).
- Verb phrases are stored as `Lust haben`, `träumen`, `zufrieden sein` with the preposition in the
  note (a front like "träumen von" breaks conjugate.js / the text checker).
- `grammarTopics: ["verben-praeposition"]` – chosen because the page lists those pairs; no grammar
  photo yet. 📰 Lesen "Hitze und Kälte". The picture captions (weather maps, thermometers) were
  not made into cards.
- Unsure readings: none – the learner confirmed Hauptstadt = "¨-e" (Pl. Hauptstädte).

| Book box | In the app |
|---|---|
| Lernwortschatz Einheit 18 | 🃏 Lernen → 📚 Themen → 🌡️ Wetter & Klima |
| Verben mit Präposition | same chapter (📌 → Verben mit Präposition) |
| Lesetext | ☰ Mehr → 📰 Lesen → Hitze und Kälte |

### 2026-11-17 – Einheit 17 Lernwortschatz + Lokale Präpositionen (Menschen A2 + Grammatik aktiv Kap. 37–38)
- **New chapter `unterwegs`** "Unterwegs" 🛣️ (`added` 2026-11-17 → 🆕 banner), 30 cards from the
  Lernwortschatz page: die Abfahrt, Ankunft, Autobahn, Fähre, das Gebirge, die Grenze, Insel,
  das Kraftfahrzeug (Kfz · CH: Motorfahrzeug), die Küste, der Motor, die Panne, Region, der
  Reifen, die Tankstelle, tanken, überqueren, der Bauer (n-Deklination note), das Feld, die
  Kassette, das Pech, die Seite, der Zufall, jemand, niemand, ärgerlich, bekannt, insgesamt,
  mitten, plötzlich, Nicht zu glauben! (A: Nicht zu fassen!). Already in the app → `alsoCards`:
  `tourismus2::wechseln`, `meintag::müde`. Not made into cards: words that are only on the
  Kommunikation page (Sandstraße, Friedhof …).
- **Grammar** (`grammarTopics`: praep-ort#urlaub-orte, praep-ort#wohin-wo, indefinitpronomen):
  - `praep-ort` ← Menschen A2 grammar box "Lokale Präpositionen: Wohin? + Akkusativ (außer bei
    nach) / Wo? + Dativ" (ans Meer / am Meer, an die Küste, auf eine Insel, aufs Land, in die
    Berge / in den Bergen, ins Gebirge, nach Rumänien / in Rumänien, ⚠ in die Schweiz) + points
    "Urlaub: an, auf oder in?" (with the Kettenübung "Wo warst du im Urlaub?").
  - `praep-ort` ← Grammatik aktiv Kap. 37–38 table "Lokale Präpositionen: Wohin? und Wo?" (in /
    nach / an / auf / zu–bei with the book's rules: Länder mit Artikel, Räume und Orte, ⚠ Garten,
    Park …, vertikaler / horizontaler Kontakt, „Wasser“, Personen, Aktivitäten, Firmennamen),
    points ans/am/ins/im/auf dem Wasser, nach Hause / zu Hause, Kurzformen; warning (auf einer
    Insel, nicht nach die Schweiz). +7 Üben (20).
  - New topic **`indefinitpronomen`** "jemand, niemand, etwas, nichts" (Nomen & Artikel) from the
    INFO box (etwas ↔ nichts, einer ↔ keiner, jemand ↔ niemand): Q&A table, jemanden/jemandem,
    warning "only one negative". 10 Üben.
- 📰 Lesen "Eine Reise mit Pannen"; 🧱 Sätze set `unterwegs-kommentieren` (the "etwas
  kommentieren" box: Nicht zu glauben!, So ein Zufall!, Das hat sicher Spaß gemacht, So ein
  Pech! … + a dialogue "Nach dem Urlaub").
- Unsure readings: none in the words. Page numbers of the grammar photos weren't visible
  (see Pending).

| Book box | In the app |
|---|---|
| Lernwortschatz Einheit 17 | 🃏 Lernen → 📚 Themen → 🛣️ Unterwegs |
| Grammatik: Lokale Präpositionen (Wohin?/Wo?) | 📖 Grammatik → Woher? Wo? Wohin? – Orte (📌 under Unterwegs) |
| Grammatik aktiv Kap. 37–38 | same topic, table "Lokale Präpositionen: Wohin? und Wo?" |
| INFO etwas/nichts, jemand/niemand | 📖 Grammatik → jemand, niemand, etwas, nichts |
| Kommunikation: etwas kommentieren | 🧱 Sätze → Unterwegs: etwas kommentieren |

### 2026-11-12 – German column headings + tap a grammar word for its meaning
- The learner: table column headings were still English; prepositions and question words
  (woher, wohin, nach …) should show their meanings on tap – several meanings for nach.
- **Column headings** show German with the reader's language small underneath (HeadCell,
  all topics) – e.g. "Ort · Place".
- **Tap a word:** 53 grammar words (question words, prepositions with case, short forms
  zum/zur/vom/beim/im/ins/am/ans, weil/dass/wenn/ob/obwohl/deshalb/trotzdem, geradeaus/
  links/rechts/oben/unten) in `src/data/grammar/words.json`. In every grammar topic they
  have a dashed underline; a tap opens a small box next to the word (WordPopover): meanings,
  each with a German example + English, 🔊, case, and a 📖 link to the word's topic. Closes
  on ✕, tap elsewhere, scroll, Esc. A tap on a word inside a German sentence doesn't open
  the sentence's English. Words that are also English (in, an, am, um, links) link in
  English text only when highlighted.
- Tests: `engine/grammarWords.test.js` (format, examples use the word, topics exist,
  linking rules).

### 2026-11-12 – Grammar: German headings + German sentences visible in bullets
- The learner (screenshot of Woher? Wo? Wohin?): headings were English only, and "Giving
  directions" showed only English sentences – why, and where is the German? Cause: with
  English as the translation language every `{de, en}` text showed its English only, so
  the book's direction sentences were hidden.
- **Headings:** every section heading now shows the German title (as in the book) with
  the English small underneath (`SectionTitle` in GrammarSections.jsx) – all topics.
- **Bullets:** a points item can be `{t, en}` like a table cell: the German shows, the
  English on tap, "🇬🇧 English" shows all. Converted: praep-ort "Einen Weg beschreiben"
  (5 sentences); Indirekte Fragen already showed its German. The English under a tapped
  sentence no longer shows raw `**`.
- Test (grammarContent.test.js): converted topics may hide no German sentence; the other
  topics still have 19 such bullets – the number may only go down.

### 2026-11-11 – 📌 Chapter grammar + 🔍 jump to the matching section (learner's wish)
- The learner: "one book page ends up in different topics – how do I find it?" They study
  both by chapter (right after class) and later by topic. Agreed fix, three pieces:
  1. **Jump to the part:** a 🔍 grammar result opens the topic **at the section that
     matched** and lights it up (`globalSearch.js` returns `section`; `GrammarSections.jsx`
     anchors every section; `GrammarView` focus.section; `.grammar-flash` in index.css).
  2. **Book wording:** sections can carry `id` and `book` ("📗 Menschen A2 · Einheit 16 ·
     S. 94", searchable – "Einheit 16" finds them). `praep-ort` "Im Haus …" renamed to the
     book's box title "Lokale Präpositionen: gegenüber von, an … vorbei + Dativ, durch +
     Akkusativ".
  3. **📌 Zu diesem Kapitel:** chapters list their grammar (`grammarTopics`, `key#section`);
     the Grammatik tab shows a 📌 box for the selected chapters (folded when > 2).
     First: Hotel 2 → Indirekte Fragen, Lokale Präpositionen, Einen Weg beschreiben.
- CLAUDE.md: new "Chapter grammar" section + rule to end each import with "📍 Where to
  find it". Tests: `engine/chapterGrammar.test.js`, 3 new search tests.

### 2026-11-11 – Check of Menschen A2 p. 93–94 (Einheit 16): two small gaps filled
- The learner sent p. 93 (Übung 6a + grammar box) and p. 94 (Grammatik/Kommunikation) again.
  Almost everything was already in the app (2026-11-09 entry). Added:
  - `praep-ort` "Einen Weg beschreiben": the p. 93 box "von dem = vom, an dem = am" as its own
    point (am Frühstücksraum vorbei, gegenüber vom Schwimmbad; no short form with die).
  - 🧱 Sätze `hotel2-info`: second dialogue "Ein Zimmer buchen", the book's "im Hotel: ein
    Zimmer buchen" box line by line (Darf ich fragen, wie lange …, Möchten Sie es buchen? …).
- The learner's answers in 6a (am … vorbei, durch, gegenüber vom) are all correct.

### 2026-11-09 – Indirekte Fragen (Grammatik aktiv Kap. 72) + Einheit 16 Grammatik/Kommunikation (book p. 94)
- New grammar topic **`indirekte-fragen`** "Indirekte Fragen" (Satz & Fragen, after Fragewörter;
  level A2 because Menschen A2 Einheit 16 teaches it – Grammatik aktiv marks it B1): direkte →
  indirekte Frage, word-order table from Kap. 72, openers (Können Sie mir sagen, Wissen Sie, Darf
  ich fragen, Ich würde gern wissen …), rules (ob for yes/no, separable verbs, modal/Perfekt last,
  gibt es, ? or .), warning (verb not in front; ob not wenn). 10 Üben questions. Glossary row
  "indirekte Frage"; the Nebensatz topic's "Höflich fragen" points to it.
- `praep-ort` ← p. 94: table gegenüber von / an … vorbei + Dativ, durch + Akkusativ
  (Frühstücksraum, Restaurant, Bar, Konferenzräume), "Einen Weg beschreiben" phrases, warning
  (an … vorbei always Dativ). +3 Üben (13). `praep-dativ`: gegenüber (von) … vom Bahnhof.
  Hotel 2 cards durch, gegenüber, vorbei, an … vorbei also link `praep-ort`.
- 🧱 Sätze: new set `hotel2-info` "Im Hotel: höflich fragen und Wege beschreiben" (12 sentences
  from the Kommunikation boxes + a dialogue asking about the Schwimmbad).
- Not added as cards: Sauna, Glastür, Treppenhaus, Keller, Öffnungszeiten (Kommunikation page,
  not Lernwortschatz). Unsure readings: none.

### 2026-11-04 – Einheit 16 Lernwortschatz (book p. 133): new chapter 🛎️ Hotel 2
- From a photo of p. 133 (Modul 6): new chapter **`hotel2`** "Hotel 2" (`added` 2026-11-04 → 🆕
  banner), 24 cards: der Aufenthalt, das Doppel-/Einzelzimmer, die Empfangshalle, der Fitness-/
  Frühstücks-/Konferenzraum, die Halb-/Vollpension, der Kiosk (A: die Trafik), die Konferenz,
  das Nichtraucherzimmer, der Parkplatz, die Rezeption, wecken, frei, der Ärger, der Raucher,
  der Spaß (Viel Spaß! in the note), durch (+Akk), gegenüber (+Dat), vorbei, an … vorbei (+Dat),
  überall. `angenehm` already existed in ⭐ Meine Wörter → linked with `alsoCards`.
  `der Spaß` is new (only `Spaß machen` existed in Freizeit); the old A1 🏨 Hotel chapter had
  none of these words. `card-ids.json` updated.
- 📰 Lesen "Mit dem Rad an der Donau" and 🧱 Sätze set "Im Hotel einchecken" (12 sentences +
  a reception dialogue).
- 🔍 Fehler-Check: `an … vorbei` is always Dativ – "Wir fahren am Dom vorbei" was marked as a
  possible Akkusativ mistake (fahren = going verb). Fixed in `wantedTwoWay` + tests.
- Unsure readings: none. Halbpension/Vollpension/Ärger have no plural on the page → "kein
  Plural". The grammar of Einheit 16 (durch, gegenüber, an … vorbei, um … herum …) is not
  photographed yet – existing topics praep-akkusativ / praep-dativ are linked.

### 2026-11-03 – Correction: dative + accusative verbs only under "Verben mit Dativ und Akkusativ"
- The learner asked if the 26 verbs really belong to both dative topics. They don't: the
  book splits them ("Verben mit Akkusativ und Dativ" / "Verben mit Dativ"). In the 26 the
  accusative thing is the main object and the dative person is extra, often optional
  (Ich kaufe einen Laptop.); dative-only verbs have just the dative (Ich helfe dir.).
  A "Verben mit Dativ" chip on kaufen suggested it works like helfen.
- Removed `verben-dativ` from all 26 (27 cards, schreiben twice), including tags older
  than today (bringen, geben, schenken, zeigen …). **Rule:** 26 → `verben-dativ-akkusativ`
  only; 15 → `verben-dativ` only; `verben-akkusativ` on kaufen/bezahlen/bestellen stays.
  Outside the list: vertrauen, raten, einfallen (dative) and wegnehmen (Dat + Akk) were
  already right. The dative topic's small "Dativ + Akkusativ" table stays as a pointer.

### 2026-11-03 – Grammar links for all 41 verbs of 📋 Verben mit Dativ (Grammatik aktiv p. 259)
- The learner asked whether the grammar topics link these verbs. Only some did (hand tags
  had been added in bits), e.g. reservieren, reparieren, wünschen, anbieten had no link.
- (Corrected in the entry above: the 26 now carry only `verben-dativ-akkusativ`.)
  First rule, by the book's two groups: the 26 "Akkusativ und Dativ" cards carry
  `verben-dativ` + `verben-dativ-akkusativ` (the dative topic has a Dativ + Akkusativ table
  too); the 15 "Dativ" cards carry `verben-dativ`. 25 tags added (extra-topics.json,
  irregular-verbs.json, kleidung.json). Existing `verben-akkusativ` links (kaufen,
  bezahlen, bestellen) stay.
- gehen and stehen get `verben-dativ` for the book's idioms (Wie geht es dir? Das Kleid
  steht ihr gut.), though their cards show the motion/position meaning.

### 2026-11-03 – Grammatik aktiv Kap. 18 (Dativ), 19 (Possessivartikel), 21 (Personalpronomen)
- Three photos; all three were partly in the app, so only the missing parts were added.
- `kasus-ueberblick` ← Kap. 18 "Ich fahre mit dem Auto": table Nominativ → Dativ per gender
  (dem/einem/keinem · der/einer/keiner · den/–/keinen …-n), points (m = n in the dative,
  plural -n, no -n after -s: mit zwei Autos, Possessiv like kein: mit meinem Auto).
- `kasus-ueberblick` ← Kap. 21 "Nur mit dir – nie ohne dich": the pronoun table was already
  there; added the book's noun → pronoun sentences (liebt den Mann → liebt ihn …) and the
  title sentence as an example. +4 Üben (17).
- `possessivartikel` ← Kap. 19 "Mein, dein, unser": table sein oder ihr? (er → sein Vater /
  seine Mutter, sie → ihr Vater / ihre Mutter), points (same ending as kein, Ist das Ihr
  Koffer?). +2 Üben (20).
- The learner's note on Kap. 21 ("only with you – never without you") is right.

### 2026-11-02 – New topic: Verben mit Akkusativ (the learner's wish: Akk · Dat · Dat+Akk)
- The learner wanted a matching trio in Grammatik → Verben: **Verben mit Akkusativ** (new,
  `verben-akkusativ`, A1) · Verben mit Dativ · Verben mit Dativ und Akkusativ.
- Content: Grammatik aktiv Kap. 17 (Der Kellner trinkt einen Saft, Der Mann isst den Fisch,
  Ich liebe mein Kind; table der/ein/kein → den/einen/keinen; Possessivartikel like kein) –
  moved here from `kasus-ueberblick` (that topic now points to the three verb topics); plus
  pronouns in the accusative, 20 common verbs with examples, wen?/was?, V tr., es gibt,
  time in the accusative (jeden Tag), Akk. prepositions, "no accusative here" (intransitive,
  sein/werden/heißen, dative verbs), ⚠ ein/einen, ⚠ anrufen/fragen/besuchen. 10 Üben.
- `match` links 27 verb cards by frontPattern (bekommen and mögen left out: the Perfekt
  tests use them as samples that link only to Perfekt).

### 2026-11-02 – Grammatik aktiv Kap. 17 (Akkusativ) + Kap. 23 (Verben mit Dativ)
- Two photos of Grammatik aktiv. Both topics already existed, so the books' parts were added
  to them (no new topic, no new cards – every Kap. 23 verb already has a card and a row in
  📋 Wortlisten → Verben mit Dativ).
- `kasus-ueberblick` ← Kap. 17 "Der Mann isst den Fisch": table Nominativ → Akkusativ per
  gender (der/ein/kein → den/einen/keinen), points wer?/wen?/was?, object = person or thing,
  only masculine changes, Possessivartikel like kein (Ich liebe meinen Mann). +3 Üben (13).
- `verben-dativ` ← Kap. 23 "Ich helfe dir, du dankst mir": stehen added to "Nur Dativ";
  table "Zwei Gruppen" (subject a person: antworten, gratulieren, helfen, zuhören, glauben,
  danken / subject a thing: gefallen, gehören, passen, schmecken, stehen, wehtun / es: Es tut
  mir leid, Wie geht es Ihnen?), points "Nur Nominativ und Dativ". +3 Üben (13).
- Reading note: Kap. 23 says "nicht logisch wie die Verben in Kapitel 21" – the photo reads
  21, though the dative + accusative verbs are Kap. 22; left out of the app.

### 2026-11-02 – Grammatik aktiv Kap. 22 (p. 56): verb types → Verben mit Dativ und Akkusativ
- Photo of Grammatik aktiv, Kapitel 22 "Ich kaufe meinem Sohn einen Ball – Verben mit
  Akkusativ und Dativ". Added to the existing topic `verben-dativ-akkusativ` (no new topic):
  table "Welche Fälle braucht das Verb?" (nur Nominativ / intransitiv: Der Mann lacht ·
  + Akkusativ / transitiv: Der Kellner trinkt einen Saft · + Dativ + Akkusativ: Der Kellner
  bringt dem Mann den Fisch · nur Dativ → Kap. 23), points (subject/object person or thing,
  dative without preposition = a person/living being, V tr. / V itr.), and the book's
  "Wortposition bei Nomen" sentences in the order table.
- 📘 Grammatik-Wörter: new rows transitiv, intransitiv.
- ✏️ Üben: 4 new questions (14). The book's exercise 1 sentences are not used.
- Cards verkaufen, servieren, kochen linked to the topic.

### 2026-11-02 – 🔍 Search from the Grammatik tab
- The learner couldn't search from a grammar topic. Checked every area: the 🔍 search button
  was only on 🏠 Heute and 🃏 Lernen – none in 📖 Grammatik (list or open topic) and none
  in 📕 Fehlerheft.
- 📖 Grammatik now has it: a "🔍 Suchen: Wörter & Grammatik" box above the group chips, and
  a 🔍 button in the sticky bar of an open topic (next to ‹ ›), so it stays on screen while
  scrolling. GrammarView `onSearch` → App.jsx `setSearchOpen(true)`. Opening a grammar
  result from there works, and "← Zurück zur Suche" returns to the search.
- Checked at 360/390px: no sideways scroll.
- Still without search: 📕 Fehlerheft (not asked; offered to the learner).

### 2026-11-02 – Possessivartikel: Akkusativ + Dativ, 3-step method (Arbeitsbuch p. 116)
- The learner was stuck on Arbeitsbuch p. 116, 3a (Possessivartikel im Dativ: "Ich bringe
  meiner Schwester …"). The topic `possessivartikel` only had nominative endings. Rewritten:
  Schritt 1 Wer besitzt? → Schritt 2 Welcher Fall? (Wer/Wen/Wem + dative signals) →
  Schritt 3 Endung (Nom/Akk/Dat × der/die/das/Pl.), trick "ending = end of the article"
  (dem → meinem), all dative forms per person, 5 worked examples, ⚠ "Ihr schenkt euren",
  ⚠ owner decides (Hans → seiner Schwester), ⚠ eur- / Dativ Plural -n.
- ✏️ Üben: 8 new questions (dative/accusative) → 18. The book's own sentences are not used,
  so the workbook page stays a real test. Answers given in chat.

### 2026-11-02 – Einheit 15 Grammatik + Kommunikation (book p. 86): Dativ + Akkusativ
- From a photo of p. 86 (Modul 5): new grammar topic **`verben-dativ-akkusativ`** "Verben mit
  Dativ und Akkusativ: Wem? Was?" (group Verben, after `verben-dativ`): the book's verb list
  (schenken, geben, empfehlen, schicken, wegnehmen, leihen, bringen, erzählen, zeigen, holen,
  schreiben, kaufen) with one example each, the book's **Stellung der Objekte** table (Der
  Tatort gibt den Zuschauern/ihnen Abwechslung → gibt sie den Zuschauern/ihnen), two ⚠ (es ihm,
  no „zu“ for "to"), 10 ✏️ Üben questions. `verben-dativ` points to it.
- Tagged the existing verb cards with the topic (schenken, geben, empfehlen, leihen, schicken,
  bringen, erzählen, zeigen, holen, schreiben, kaufen, erklären).
- 📺 Medien: 5 new cards from the page – weg·nehmen, die Abwechslung, die Mediathek, die
  Lieblingssendung, anschließend (`card-ids.json` updated).
- Kommunikation "über Fernsehgewohnheiten sprechen" → new 🧱 Sätze set `medien`
  "Fernsehgewohnheiten": 12 sentences filled in from the box + one dialogue.
- Unsure readings: none; plural -en for Abwechslung/Mediathek/Lieblingssendung is the
  dictionary form (not on this page).

### 2026-10-22 – 🔍 Fehler-Check: two-way prepositions, endings without article, 📖 unknown words
- **Wechselpräpositionen** (round 6 Kasus): in/an/auf/hinter/neben/über/unter/vor/zwischen
  and im/am/ins/ans. The verb of the clause part (split at und/oder/aber) decides:
  placing verbs (legen, stellen, bringen …) → Akkusativ (error), going verbs (gehen,
  fahren …) → Akkusativ but only 🔎 "check" (im Park spazieren gehen is Dativ), place
  verbs (sein, wohnen, liegen, arbeiten …) → Dativ (error). Skipped: fixed verb +
  preposition (warten auf, denken an, sich freuen über …), a particle at the end (Die
  Sonne geht im Osten auf), sein/haben as helper verbs; time words (in der Woche, vor
  einem Jahr) → Dativ; Ferien/Urlaub: both cases are right.
- **Adjective endings without an article** (round 7): strong endings (gutes Wetter, mit
  kaltem Wasser, liebe Grüße, zwei neue Autos); a bare adjective counts only after a
  preposition or ist/sind (else it is an adverb: Ich mache regelmäßig Sport).
- **Words without a card:** the check lists them ("📖 3 Wörter kennt die App nicht …");
  "🌐 Im Wörterbuch nachschlagen" looks them up in de.wiktionary (engine/wiktionary.js,
  online; inflected forms are followed to the base word via {{Grundformverweis …}}, new
  `entry.lemma`) and checks the text again with them (textCheck.js unknownWords,
  lookUpUnknown, extendLexicon; buildLexicon now built from addNoun/addVerb/addAdjective).
  Kept in memory per text while the app is open. Names after Liebe/Frau/Herr are skipped.
- New permanent test: the app's 1,676 own sentences must give 0 errors and 0 Kasus
  hints (it found and fixed: Urlaub is no time word, das Essen ≠ essen, regelmäßig/häufig
  as adverbs, „und fahren“ in the same clause, ist/hat as helper verbs).
- This sandbox can't reach Wiktionary; tested with pages in its format and a browser
  test that answers the app's real request.

### 2026-10-22 – 🔍 Fehler-Check: noun subjects, Perfekt, articles, cases, endings; ist umgezogen
- `um·ziehen`: the 📋 Grammatik-aktiv row said "hat/ist umgezogen" and overrode the
  card's "ist umgezogen"; now "ist/hat umgezogen" (learner's choice: ist first, the
  book's hat kept as the 2nd form, like ausziehen).
- The learner asked to catch „Die Blumen hat mich sehr gefällt“ and to check cases and
  endings. engine/textCheck.js now also knows each noun's gender and plural
  (pluralOf from modes/forms/buildForms.js; "nur Plural" cards = plural), adjectives
  (with their endings) and the dative verbs (📋 Verben mit Dativ, group "Dativ"):
  - round 2 Verbform + noun subjects („Die Blumen hat“ → haben, „Der Tisch sind“ → ist;
    object first like „Die Blumen kaufe ich“ is left alone) + Perfekt with a wrong
    form at the end („hat … gefällt“ → gefallen, „bin … gehen“ → gegangen);
  - round 5 Artikel + wrong gender („Die Tisch“ → Der Tisch, „einen Lampe“ → eine);
  - NEW round 6 Kasus (extra, not in the book): mit/nach/bei/seit/von/zu/aus + Dativ,
    für/ohne/gegen/um/durch + Akkusativ („mit das Auto“ → mit dem Auto), zum/zur/im …
    by gender („zur Bahnhof“ → zum), dative plural -n, helfen/gefallen/danken … + mir/
    dir/ihm („mich“ → mir);
  - NEW round 7 Adjektivendungen (extra): after der/die/das and ein/kein/mein
    („mit dem neu Auto“ → neuen, „ein schöne Geschenk“ → schönes).
- False-alarm test: all 1,676 correct sentences in the app (📰 Lesen, 🧱 Sätze, DTZ model
  letters, card examples) give 0 errors; that run fixed plural-only nouns, „ein paar“,
  adjectives that look like nouns (eine junge Frau), „…, wann ich will“, numbers between
  article and noun, „weiß“ (white vs. wissen), „es sind“.
- Still not checked: adjective endings without an article, two-way prepositions
  (in/an/auf … Wo? or Wohin?), words the app has no card for – the 🤖 AI check covers those.

### 2026-10-22 – 🔍 Fehler-Check: read your text once per mistake (Menschen A2 tip)
- From the learner's photo (Menschen A2, „Fehler in eigenen Texten finden“): the five
  checks + "Das mache ich oft falsch" + TIPP: read the text once per error type.
- `engine/textCheck.js`: five rounds, each marks places in the text –
  1 Nomen groß (known noun in lower case → error), 2 Verben konjugiert (pronoun + verb
  form that doesn't fit, with the right form from engine/conjugate.js), 3 Verb
  Position 2 („Heute ich gehe“, „Weil …, ich bleibe“), 4 Verb am Ende („weil ich habe
  keine Zeit“ → „weil ich keine Zeit habe“), 5 Artikel (hint only). It knows the
  app's cards + sein/haben/werden/wissen/modal verbs; unknown words are never marked.
  Checked against the DTZ model letters for false alarms.
- `components/TextCheck.jsx`: rounds as tabs (count of marks), rule de/en, 📖 link,
  the text with only that round's marks, the list with fixes; **⭐ Das mache ich oft
  falsch** (STORAGE_KEYS.WRITING_WEAK, in backups): ticked rounds come first, own
  points become extra rounds; both go into the AI requests.
- Where: **☰ Mehr → ✍️ Text prüfen** (`modes/textcheck/TextCheckView.jsx`, full-screen
  layer, draft kept in STORAGE_KEYS.TEXT_CHECK, 🤖 "korrigieren lassen" via
  textCorrectionPrompt; 📖 → back returns to the same round) and **DTZ Schreiben**
  after "Abgeben" (folded "🔍 Fehler-Check", no 📖 links there; the DTZ AI request now
  lists the ⭐ points too).
- Not caught: mistakes with a noun subject („Die Blumen hat mich gefällt“ – should be
  „Die Blumen haben mir gefallen“); cases/endings – that's what the AI check is for.

### 2026-10-22 – Back button, second fix: one guard per tap
- The learner: still closing after two backs. The earlier test used Playwright's
  goBack (no Chrome skipping) and page.evaluate (counts as a user gesture), so it
  couldn't see the bug. New test: headed Chromium on Xvfb, a real OS-level Alt+←
  (python-xlib XTest) = the browser's own back with its skipping, pauses of 6–7 s
  like a person reading, state read via CDP with userGesture:false. It reproduced
  the bug on the live version (Wortlisten: back 3 left the app instead of Heute).
- Cause: Chrome trusts only ONE new history entry per tap; the 8 guards added in one
  tap were jumped over. Now every tap (pointerup/keydown) while something is open adds
  exactly one guard (max 30), and the tap that opens something adds the first one;
  nothing is added after a back press unless all guards are used up.
- Same test after the fix, real back each time: Wortlisten grammar → card back → list
  → list overview → Heute → leaves; Karten grammar → Lernen → Heute → leaves; Heute
  fällig grammar → review → Heute → leaves; 🔍 grammar → search → Heute → leaves; also
  with fast backs (0.6 s).

### 2026-10-22 – Back button: the app no longer closes after two backs in a row
- The learner: Wortlisten → card → 📖 grammar → back (card, fine) → back again closed the
  whole app instead of stepping back / going to the start screen; same in other areas.
- Cause (engine/useBackButton.js): one guard history entry, put back after every back
  press. Chrome skips history entries a page adds *without a tap* (its protection
  against back-button traps), so after a re-added guard the next back skipped past the
  app's own page and left the app.
- Now a stock of 8 guards (`{appBack: n}`, depth read from history.state) is added
  while the learner taps (user activation: on every pointerup/keyup and right after a
  tap opens something); back presses use them up without adding untrusted ones. Back
  at the start screen, the remaining guards are removed (`history.go(-depth)`), so the
  next back leaves the app as before.
- Browser check (back pressed repeatedly): Wortlisten grammar → card back → list → list
  overview → start screen → leaves; Karten: grammar → Lernen → Heute → leaves; Heute
  fällig: grammar → review → Heute → leaves. Chrome's skipping itself only happens with
  the phone's real back button, so the final check is on the learner's phone.

### 2026-10-22 – Back from a grammar topic: page stays where it was, no scrolling
- The learner: after "← Zurück" the page scrolled down to the card (smooth), unlike
  📊 Alle Formen, which just closes. Three scrolls caused it: App.jsx
  `showContent("tabs")`, `Reveal` (scrolls an opened card into view) and the 🔍 search
  layer jumping to the top when it opens.
- Now `openGrammar` saves the page's scroll position and that of the open 📋/🔍 layer
  (`data-scroll-layer`, `engine/scrollBack.js`); `backFromGrammar` puts both back in a
  `useLayoutEffect` (before the screen is painted) and quiets `Reveal` for 1 s; the
  search layer only resets to the top for a new query, not on opening.
- Checked frame by frame in Wortlisten, 🔍 search, Heute fällig and Karten: the scroll
  value goes straight to the saved one, nothing in between.

### 2026-10-22 – Back from a grammar topic: card already on its back, no flip animation
- The learner noticed the card played its flip after "← Zurück" (as if tapped), while
  📊 Alle Formen comes back without movement. Cause: the card is rebuilt after the
  Grammatik tab and started on its front, then turned. FlipCard now starts on its back
  (`useState(startFlipped)`), and the reset effect only turns a card to its front when
  a *different* card is shown (not on mount). Checked frame by frame: only 180°.

### 2026-10-22 – "← Zurück" from a grammar topic returns to the card's back
- The learner: after 📖 Perfekt on a card's back, back went to the list (Wortlisten) or
  to the card's front (Heute fällig) – they had to find the word and flip it again.
- Now a card's 📖 chip calls `openGrammar(key, cardId)`; on "← Zurück" App.jsx sets
  `returnCard` (GrammarNavCtx, cleared after 2 s) and the view reopens that card:
  FlipCard starts on its back; ListView reopens the row, SearchResults / MistakeBook
  the result, ReadingView the word. Karten and Heute fällig keep their place as before.
  The 📊 Alle Formen sheet's 📖 chips return to the card it was opened from.
- Checked in the browser: Wortlisten, 🔍 search, Heute fällig and Karten all come back
  to the same card, flipped.

### 2026-10-22 – 📖 chips open from 📋 Wortlisten; filter chips: one tap = only that
- The learner: in Wortlisten, a card's 📖 Perfekt / Präteritum chip didn't open. It did
  open the Grammatik tab, but behind the Wortlisten layer (z 100). Now `openGrammar`
  closes the layer and remembers it (`grammarFrom.lists`): "← Zurück" / the back
  gesture reopens the list.
- The learner: to study only Verben they had to untick Alle, then tick Verben – the
  first tap on Verben took Verben *away*. Now (`engine/filters.js tapChip`, used by
  `components/CategoryFilter.jsx` – word types, A1/A2 and sources): with all on, a tap
  on a chip shows **only that one**; further taps add/remove; removing the last one
  shows all again (never an empty, cardless filter); "Alle" always selects all.

### 2026-10-22 – 📊 Alle Formen: a verb's whole conjugation
- The learner showed another app's "More Conjugation" window and asked for it here, A2
  first. New full-screen layer `components/ConjugationSheet.jsx` (z 150, back gesture
  steps back: App.jsx `conjStack` first in `backAction`), opened via
  `context/ConjugationCtx.js` `openConjugation(cardId)` from: the back of every verb card
  (**📊 Alle Formen** under the forms table – so Karten, Heute fällig, 🔍 search, Lesen,
  Fehlerheft all have it), 🔁 Formen after each answer, and 📋 Wortlisten (an opened row).
- Forms are built offline in `engine/conjugate.js` from the card's infinitive + er-Präsens
  + Präteritum + Perfekt (VERB_FORMS): rules for the persons, own tables for sein, haben,
  werden, wissen, tun and the modal verbs; separable (fahre ab), reflexive (freue mich,
  merke mir), phrases (höre Musik, wohne in …). Alternatives (bäckt/backt, hat/ist
  gesessen) → modern form in the table, the other as a 💡 note. möchten: Präsens +
  Präteritum (wollte) only.
- Open: Präsens, Perfekt, Präteritum, Imperativ, Konjunktiv II (own form for sein/haben/
  modals/wissen, else würde + Inf.), Futur I. Folded "➕ Mehr Zeitformen (B1)":
  Plusquamperfekt, Futur II, Konjunktiv I (+ Perfekt), Konjunktiv II Präteritum (läse) and
  Plusquamperfekt. Endings blue, irregular stems orange; "Merk dir: liest · las · gelesen".
- **🙈 Selbst testen** hides every form; say it, tap the row to check (+ 🔊). **🔗 Geht
  wie …**: the app's verbs with the same pattern (strong verbs by stem vowels, e.g. lesen
  e – ie – a – e like sehen; regular ones by kind: -ieren, -e- (arbeitest), -eln/-ern;
  modal verbs together); a tap opens that verb on top.
- Checked all 338 verbs by eye; `engine/conjugate.test.js` holds hand-checked forms and
  makes every verb in the app conjugate.

### 2026-10-22 – 🎚 Filter folded by default
- The learner's screenshot: the level (A1/A2) and source chips (Einheit 3 … 15,
  Grammatik aktiv, KI-Eingang …, Ohne Quelle) filled the screen above the card. Now they
  sit behind one button **"🎚 Filter · alle Niveaus · alle Quellen ▾"**, closed on every
  start; tap to open/close. The button says what is chosen ("A2 · 7 von 8 Quellen"), so
  a narrowed filter isn't forgotten while folded. App.jsx `filtersOpen`, `filterSummary`.
  The word-type chips (Nomen/Verben/…) stay as they were.

### 2026-10-21 – KI-Eingang: 8 searched words → 8 new cards
- Export pasted by the learner (all "Suche" entries); worked in per
  `docs/ai-inbox/README.md`, report in `docs/ai-inbox/done/ki-eingang-2026-10-21.md`.
- 📺 Medien: die Lüge, das Geräusch, ab·stellen, erfolgreich, der Darsteller, der
  Regisseur, die Regie (now 39 + 🔗 das Fernsehen). 📖 Sprachen lernen: der Textabschnitt.
- Corrected the automatic translations: erfolgreich ≠ "Pass", Darsteller ≠ "Harry
  Potter", Regie ≠ "Management"; Geräusche → singular card das Geräusch.

### 2026-10-21 – 📺 Medien: own card "feste Gewohnheit"
- The learner pointed out that the page's word is **feste Gewohnheit** (printed under
  fest). Checked: no card had it (only fest's example) → new card `feste Gewohnheit`
  (sonst, "fixed habit, routine") after **fest**; fest got its own example (eine feste
  Stelle). The 🔗 link to die Gewohnheit (Lebensmittel & Einkaufen) was removed again –
  not on this page; Medien still shows 🔗 das Fernsehen. 📰 Lesen links the new card.

### 2026-10-21 – Chapters can show cards from other chapters (alsoCards)
- The learner asked to see das Fernsehen and (feste) Gewohnheit in 📺 Medien too, as the
  same card, not a copy. New chapter field `"alsoCards": ["deck::front", …]`
  (`data/index.js alsoCardsOf`): the card view, all study modes, the source chips and
  the 🆕 banner count include them; they keep their own id, so progress is shared
  (checked: ✓ Gekonnt in Medien saved `stadt::das Fernsehen`). Badge: 🔗 + home chapter.
- Medien: `stadt::das Fernsehen`, `lebensmittel-einkaufen::die Gewohnheit` → 33 cards
  (Gewohnheit removed again later the same day, see above).
- Test `src/data/alsoCards.test.js`: ids exist, from another chapter, no repeats.

### 2026-10-21 – New chapter 📺 Medien (Menschen A2 · Einheit 15)
- From a photo of the Lernwortschatz page of Einheit 15: new chapter `medien` (`added`
  today), **31 cards** – Medien (die DVD, die Folge, der Krimi, das Programm, der Rundfunk,
  der Sender, der Privatsender, die Sendung, die Serie, der Spielfilm, das Video, der
  Zuschauer, gucken, produzieren, öffentlich, privat) and Weitere wichtige Wörter (der
  Anzug, der Fahrplan, die Gaststätte, die Gegend, der Kinderwagen, das Parfüm, die Rose,
  der Topf, bedeuten, eigen, fest, knapp, sozial, außer, inzwischen). A/CH variants in `sub`.
- **Not added (already in the app):** das Fernsehen (🏙 Stadt & Zeit); die Gewohnheit
  (Lebensmittel & Einkaufen) – the page's "feste Gewohnheit" is the example on **fest**.
- Readings to note: Privatsender has no plural printed (card says `Pl. -` like Sender);
  "eigen-" is printed with a hyphen (card front `eigen`, note: always with an ending);
  außer linked to Präpositionen mit Dativ.
- 📰 Lesen: "Sonntagabend: Tatort" (3 paragraphs, 3 questions).

### 2026-10-21 – Verb forms on every verb card, card overlap fixed, Formen: Präsens + Präteritum
- **Overlap fix** (learner's screenshot: freuen (sich) – meaning over the top edge, English
  under ✓ Gekonnt): the card had a fixed 300px height with both faces on top of it. Now
  both faces share one CSS grid cell (FlipCard.jsx `stacked`), so a full back makes the
  card taller instead of spilling over.
- **Verb forms on the card** (learner chose: forms on the back, only the verb on the front):
  a small table er/sie/es · Präteritum · Perfekt on the back of every verb card.
  - Source (`data/index.js VERB_FORMS`): the Grammatik aktiv table first (130 verbs), else
    the card's new `"forms": {praes, praet}` (196 verbs, written and checked by hand;
    modal verbs also `perf`), the Irregular deck's Präteritum/Partizip, the Perfekt from
    `sub`. möchten has no Perfekt. Phrases keep their words (Musik hören → hört Musik).
  - `src/data/verbForms.test.js`: every verb card has praes + praet + Perfekt.
- **🔁 Formen**: new drills **Präsens (er)** and **Präteritum** next to Perfekt and Plural
  (2×2 buttons); single verbs only (no phrases), "bäckt/backt" accepts either.

### 2026-10-20 – 📋 Wortlisten: Grammatik aktiv verb lists, multi-source cards
- From photos of a separate grammar book, **Grammatik aktiv** (not Menschen A2): the
  "Unregelmäßige Verben" table (130 verbs, 3 pages) and "Verben mit Akkusativ und Dativ /
  Verben mit Dativ" (26 + 15). The page's third list, "Wichtige Verben mit Präpositionen",
  was not in the photos.
- Agreed with the learner: **no duplicates**. Words stay in their chapters; a list only
  points at cards, so studying it trains (and saves progress on) the chapter cards.
  - `src/data/lists/lists.json`: each row = the book's forms (Präsens er, Präteritum,
    Perfekt) or example + English, and `cards: ["deck::front", …]` (first = the card the
    list studies; a word in two decks has both ids, both get tagged).
  - New words: **44 verbs → 🎵 Irregular** (new vowel groups `ei – i – i` and `Sonstige`),
    **5 → new chapter 📚 Andere Quellen** (liefern, renovieren, servieren, verkaufen,
    zuhören; `added` today). All carry `"source": "Grammatik aktiv"`. Linked instead of
    added: streiten (sich), unterhalten (sich), vor·stellen (sich).
  - **A card can have several sources** (`data/index.js sourcesOf`): its own + the book of
    every list naming it. The 📖 line on the card shows both; the source chips match any.
    New chip **"Ohne Quelle"** for untagged cards (most older chapters), so e.g. Reisen →
    only Grammatik aktiv works (8 verbs). Before, untagged cards always passed.
  - **📚 Themen** has a "📋 Wortlisten" row: pick a list like a topic (all modes); the card
    view then shows "📋 … · Tabelle →". **☰ Mehr → 📋 Wortlisten**: the list as a table
    with search, ✓ for known words, tap a word for its card, "🃏 Lernen".
- 🔁 Formen skips Perfekt with two answers (hat gehängt/gehangen, ist/hat ausgezogen).
- Book forms kept as printed in the table: buk/backte, hat/ist gesessen, hat/ist gestanden,
  hat/ist umgezogen (chapter cards unchanged).

### 2026-10-19 – Passiv: modal verbs, sentence frame, exercises (grammar book p. 62, B1)
- From a photo of "62 Der Baum wird gepflanzt – Passiv" (B1 grammar book). The topic
  `passiv-praesens` already existed, so it was extended rather than duplicated:
  - **Wo steht was?** – the page's frame: Subjekt | Position 2 | Mitte | Ende
    (Der Baum **wird** jetzt im Wald **gepflanzt**. / Der Baum **muss** jetzt **gegossen werden**.)
  - **Passiv mit Modalverben (B1)**: modal in position 2, Partizip + werden at the end;
    all modal verbs; in a subordinate clause the modal goes last; ⚠ ❌ muss gegossen wird.
  - Aktiv → Passiv: the page's example with von + Dativ (Der Baum wird (von dem Arbeiter)
    gepflanzt); werden table: er/sie/es/**man**; 🇬🇧 line: must be watered = muss gegossen werden.
  - ✏️ 10 new questions (now 20): the page's exercise 1 (senden, operieren, verkaufen,
    informieren, behandeln, bestellen) + modal passive.
- New cards in 🏠 Haus & Natur: **pflanzen**, **gießen** (goss · hat gegossen), linked to Passiv.

### 2026-10-19 – KI-Eingang: 19 searched words → 16 new cards
- The learner pasted a KI-Eingang export (19 words searched in the app, with automatic
  translations and Wiktionary lines). Worked in per `docs/ai-inbox/README.md`; per-entry
  report in `docs/ai-inbox/done/ki-eingang-2026-10-19.md`.
- **16 new cards** (source `KI-Eingang · 2026-10-19`), each in the chapter where it fits:
  📦 Post & Pakete: verteilen, das Etikett, auf·kleben, bekleben, ab·schicken, verschließen,
  legen (→ Wechselpräpositionen) · 🔤 Sprachen lernen: üben, der Fleiß, fleißig, das
  Geschlecht (→ 📘 Grammatik-Wörter) · 📅 Mein Tag: müde · 🏠 Haus & Natur: ein·leben (sich)
  · ⚽ Freizeit: tauchen · 🏋️ Gesundheit & Fitness: entspannen (sich) · ⭐ Meine Wörter:
  der Spaßvogel. No new chapter needed.
- Already in the app: an·bieten, das Wort (Pl. Wörter), an·kreuzen. Fixed the an·bieten
  example: "ein kostenloses Frühstück" (was "einen kostenlosen").
- Corrected AI readings: Uben → üben, verteil → verteilen, einleben/entspannen are
  reflexive; wrong quick translations (müde ≠ fatigue, bekleben ≠ laminate, legen ≠ "on
  position", anbieten = offer). 📘 Grammatik-Wörter: Genus row names "das Geschlecht".
- **Search fix (root cause of 2 entries):** 🔍 didn't ignore the · of separable verbs, so
  "ankreuzen"/"anbieten" found nothing although an·kreuzen/an·bieten exist – the app then
  offered "📌 Als Karte vorschlagen". `globalSearch.js` fold now skips "·" (test added).
- `npm run ids:update` run (card-ids.json).

### 2026-10-19 – Grammar: 📘 grammar words, word meanings, a ⚠ mistake in every topic (review step 2 of 2)
- **📘 Grammatik-Wörter erklärt** (`grammatik-woerter`, new first group "Grundbegriffe"):
  kinds of words, verb forms, the sentence (subject, object, main/subordinate clause,
  position 2), the four cases (like he / him / to him / 's), tenses and forms – each with
  its meaning and a German example with English; 10 ✏️ Üben questions. Every topic's 🧭 box
  has "📘 Grammar words explained →" (not on the glossary itself).
- **Word meanings** where German words stood without English: Imperativ verbs, Verben mit
  Dativ, Komparativ adjectives, Wechselpräpositionen verb pairs (liegen = lie / legen = lay),
  preposition and connector lists, question-word verb lists (all as tap-for-English cells);
  meanings in brackets in ~35 English tips (kasus verb lists, ADUSO, DOGFU, zuerst → dann …,
  adjective examples, Präsens table: wohnen (live) / lernen (learn)).
- **⚠ Common mistake** added where there was none: kein ≠ nicht (Artikel), movement → sein
  (Perfekt), ❌ Heute Abend ich koche (Wortstellung), legen/stellen/setzen + Akk. vs.
  liegen/stehen/sitzen + Dat. (Wechselpräpositionen). Now every topic has one (test).
- Tests: a warning in every topic; the glossary comes first. CLAUDE.md (groups, glossary,
  word-meaning rule) and help text (6 languages) updated.
- Checked all 31 topics at 360/390 px with all English shown: no sideways scroll; the 📘
  link opens the glossary.

### 2026-10-19 – Grammar: 🇬🇧 compared with English + English for German in tables (review step 1 of 2)
- After a review of all 30 topics as an English speaker sees them (only 5 compared German
  with English; ~120 German sentences in tables had no English), the learner chose all five
  proposals: 1+2 now, 3–5 next.
- **🇬🇧 Compared with English** – a 4th row in the 🧭 box (`intro.english`) for all 30 topics:
  bridges and false friends (Ich will = I want; muss nicht = don't have to; Perfekt looks like
  "I have done" but means "I did"; Tomorrow I go → Morgen gehe ich; one "to" = nach/zu/in …).
- **English for German in tables** – 193 cells became `{t, en}`: tap the dotted-underlined
  German for its English, or "🇬🇧 English" above the table for all (`GrammarSections.jsx`
  GlossCell). `localize` always shows the German of such a cell; search snippets too.
- Tests: intro needs `english`; every German sentence in a table needs its English.
  Help text (6 languages) and CLAUDE.md updated.
- Checked all 30 topics at 360/390 px with every table's English shown: no sideways scroll.

### 2026-10-19 – Grammar: 🧭 Worum geht's? for all 30 topics, complete example sentences
- The learner missed an orientation at the start of a topic and found the "…" example
  sentences too thin. Mock-up first (box open / folded, page heights compared); the learner
  chose **B: folded**.
- **🧭 Worum geht's?** (`intro` in topics.json, rendered in `GrammarSections.jsx`): a folded
  box above the rule; tapped open it shows 🧭 what it is, 🗓 when you need it, 💬 one
  sentence to remember (🔊). Written for all 30 topics, German + English.
- **💡 So lernst du ein Thema** (read the rule → say the examples aloud → ✏️ Üben →
  🗂 Wörter): a tip above the topic until closed once (`STORAGE_KEYS.GRAMMAR_TIP_SEEN`),
  then in ❓ Hilfe (help.json, all six languages).
- **44 cut-off examples completed** ("…, weil ich krank bin." → "Ich gehe zum Arzt, weil ich
  krank bin.", "Könnten Sie bitte …?" → a full question, ❌ examples too), most in
  Nebensätze and Konjunktiv II. "…" stays only for patterns (ge- … -t, entweder … oder)
  and list endings.
- Tests (`grammarContent.test.js`): every topic has an intro; intros/examples without "…";
  no cut-off sentence anywhere (the check flags all 46 old cases); intros count for "no
  exercise answer on the page". CLAUDE.md: topic format + the complete-sentence rule.
- Checked all 30 topics in headless Chromium at 360/390 px: box folded, opens with all
  three parts, no sideways scroll; tip gone after closing and reloading. The folded box adds
  about 60 px at the top of a topic.

### 2026-10-19 – Grammar: Passiv Präsens (new), Konjunktiv II extended, 🎁 Danke & Freude
- From two textbook photos: the Lektion 14 Grammatik/Kommunikation box (Passiv Präsens,
  "Freude ausdrücken") and a grammar-book page "61 Wenn ich viel Geld hätte … – Konjunktiv 2:
  Gebrauch" (marked B1).
- **New topic `passiv-praesens`** (Verben, A2): werden + Partizip II (the textbook table
  Das Päckchen wird gepackt / Die Geschenke werden in den Karton gelegt), werden forms,
  Aktiv → Passiv, von + Dativ, werden's three jobs, wird ≠ würde; 10 ✏️ Üben questions.
  Linked cards: werden, packen, ein·packen, transportieren.
- **`konjunktiv-2` extended** (it already existed, so no second topic): Wünsche with
  gern / lieber / am liebsten (Er wäre gern Profisportler …), irreale Bedingung with
  Konjunktiv II in Haupt- and Nebensatz (Wenn ich viel Geld hätte, wäre ich glücklich),
  "dürfte ich Sie um einen Gefallen bitten?", Ratschlag (sollen) / Vorschlag (können)
  labelled in the table. 5 new questions (now 15), incl. the page's Wunschsätze exercise.
- **Kommunikation "Freude ausdrücken"** → new 🧱 Sätze set **🎁 Danke & Freude** (chapter
  Post & Pakete): 12 sentences + dialogue "Das Paket von Oma". Not added as cards: Vielen
  Dank, froh, Ich bin froh, dass …, freuen (sich), Gute Idee! already exist.
- Checked in headless Chromium at 360/390 px: no sideways scroll on both topics.

### 2026-10-15 – 🧱 Sätze: speaking chunks and dialogues (speaking plan, item 1)
- New study mode **🧱 Sätze** in the 🃏 Lernen row (`modes/saetze/ChunkView.jsx`): ready-made
  everyday sentences and one dialogue per set, German + English, to learn as whole chunks.
  Per line: 🔊 / 🐢 listen, 🎙 record (30 s max), ▶ Ich (own recording), 🔁 Vergleichen (the
  phone's model, then your recording), 🗑. "🙈 Aus dem Kopf" shows only the English
  (👀 Deutsch zeigen to check); in the dialogue "🙈 Meine Rolle (B) verdecken" hides only
  the learner's lines. "🔊 Alle anhören" / "Dialog anhören" (A and B in different voices
  where the phone has two). A short "So übst du" guide (listen → say along → from the
  English → record).
- **7 sets, 79 sentences, 7 dialogues** (`src/data/speaking/chunks.json`): 🗣 Alltag
  (survival phrases, always shown), 📦 Auf der Post, 🛒 Einkaufen, 🍽 Im Restaurant,
  🩺 Beim Arzt (chapter Unfall & Notfall), 🏠 Wohnung suchen (Haus & Natur), 💼 Bei der
  Arbeit (Arbeitsleben). Chapter sets show when their chapter is selected, the rest under
  "Alle 7 Sets zeigen"; the list shows 🎙 recorded/total per set.
- **Recordings stay on the device** (`engine/recordings.js`, IndexedDB `dfc-recordings`), one per
  line, keyed by the German text; not in the backup file (the view says so). useRecorder now
  also hands over the audio blob.
- Back gesture closes an open set (App.jsx `chunkKey`). Help text (6 languages) and
  CLAUDE.md (file map + chunks format) updated. New test `engine/chunks.test.js`.
- Checked in headless Chromium at 360/390 px: no sideways scroll; a recording with a fake
  microphone is saved, and is still there after a reload.
- Not in this step (next week, per the plan): automatic correction (word-by-word check),
  Sprich-Karte, Rollenspiele with the phone, Erzähl mal, Hörschleife, drills, scheduling,
  🗣 step in Heute lernen.

### 2026-10-14 – plan: speaking practice for next week
- Planning only, no app change yet: the learner asked how to improve their spoken German. The
  plan is under Pending ("NEXT WEEK – 🗣 Speaking practice"): chunk sentences and dialogues
  per chapter (the learner's idea), Sprich-Karte, Rollenspiele, Erzähl mal, recordings kept
  on the device. Then: items 5–8 accepted, and a ✅ correction design (fixed sentences
  compared word by word with speech recognition; free sentences checked by the in-app AI
  or the 🤖 Frag links; mistakes into the Fehlerheft). After a web review of speaking
  research: hint-first correction, 3× retelling with shrinking time, 30 s planning, free AI
  role-play, a weekly real-life mission; progress recording, difficult sounds and DTZ
  tags as optional extras for later.

### 2026-10-14 – Lektion 14: Post & Pakete chapter, reading text
- New chapter **📦 Post & Pakete** (`post-pakete`, Menschen A2 · Einheit 14, `added`
  2026-10-14) with 27 cards from the Lernwortschatz page: Post words (Absender, Briefkasten,
  Empfänger, Päckchen with A: Packerl / CH: Päckli, Paket, Schalter, Unterschrift, ein·packen,
  packen, transportieren, unterschreiben), Gesicht, Junge (A/CH: Bub), Mädchen, Projekt,
  Schritt, Tafel, Zentimeter, an·kreuzen, benutzen, ergänzen, gebrauchen (CH: auch brauchen),
  arm, verschieden, schließlich, Creme, Gebrauchsanweisung.
- Not added (already in the app): **denken an** – the card `denken` (Mein Tag) already
  teaches "denken an + Akk."; **die Post** (Wegbeschreibung, Gesundheit & Fitness) is only
  the page heading.
- New 📰 Lesen text: "Ein Paket für Oma".
- No grammar added – the learner sent only the word page.

### 2026-10-14 – bottom bar (step 4 of the mobile review)
- **Bottom bar** (`components/BottomNav.jsx`), fixed, always in thumb reach:
  **🏠 Heute · 🃏 Lernen · 📖 Grammatik · 📕 Fehlerheft · ☰ Mehr** – the learner's choices
  after the mock-up: Fehlerheft instead of DTZ in the bar, Lesen in ☰ Mehr, filters stay
  visible, a "Weiter, wo du warst" card. Badges: 📅 due grammar topics, open Fehlerheft entries.
- **🏠 Heute** (the app always opens here): header, streak, search box, 🎯 Heute lernen, the
  🆕 new chapters in **one box**, **"Weiter, wo du warst"** (last study mode + topics →
  Lernen), 🎓 DTZ button.
- **🃏 Lernen:** 📚 Themen + 🔍 in one row, the study modes as **one row that scrolls
  sideways** (Karten … Satzbau; Grammatik and Lesen moved out), then the A1/A2 and chapter
  filters, progress and the card – the card now starts ~390px down instead of ~1,100px.
  Going back to Lernen returns to the last study mode.
- **☰ Mehr** (`components/MoreSheet.jsx`, a sheet above the bar): 📰 Lesen, 🎓 DTZ, 💾 Sichern &
  App, 🤖 KI-Assistent, 📥 KI-Eingang (when used), 🌐 Übersetzungssprache, ❓ Hilfe, version.
  The old footer buttons are gone (the version line stays at the bottom of every page).
- App.jsx: `home` + `section` (fehler / heute / grammatik / lesen / lernen) decide what shows;
  `goSection` switches; a review or DTZ "takes over" the area it was started from.
  `grammarFrom` is now `{ mode, home, mistakes }`, so ← from a grammar topic returns to the
  exact area. Back gesture: closes the top layer, then any area → 🏠 Heute → leaves the app.
  `FloatingNext` sits above the bar.
- Help: new "Bottom bar" entry and updated DTZ/welcome lines in all six languages.
- Tested at 360/390px: every bar item, ☰ Mehr items, Weiter, plan → grammar topic → back,
  review from the plan, DTZ, search from Lernen, back gestures; no sideways scroll; tap check
  (no button's tap area lands on a neighbour).

### 2026-10-14 – bigger tap targets
- **Every button is at least 44×44px to tap** (the phone guideline), without moving the
  layout: `index.css` gives each `button` (and `a.tap`) an invisible `::after` that grows
  the tappable area around it. Buttons inside running text opt out with
  `className="inline-tap"` (📰 Lesen's tappable words – a bigger area would cover the lines
  above and below).
- **Visibly bigger where you tap most:** ← Prev / Next → / Shuffle (44px), ✓ Gekonnt / ↻ Üben
  on the card (38px, 13px text), 📖 grammar chips on cards, the A1/A2 and Nomen/Verben
  filter chips, 📚 Themen and language chips, 🎯 plan buttons, the 🆕 banner ✕ (40×40), the
  Modal ✕ (44×44), round-size button, 🔎 Nachschlagen and 🤖 Frag links, ✏️ Üben / DTZ /
  Lesen answer options (44px), search result rows (48px), Satzbau chips, Wortgitter word
  chips, Reverse/Formen tabs, ▶/⏸ audio buttons, the footer buttons.
- Checked with a script at 360px and 390px: every button on every main screen has a ≥ 44px
  tap area, and tapping the middle or edges of any button never lands on a neighbour.
  No sideways scroll.

### 2026-10-14
- **🔍 Search as a full-screen layer** (learner: "results show after the mode buttons, I have to
  scroll"). The search box now sits right under the streak bar; a tap opens
  `modes/search/SearchOverlay.jsx`: the box stays at the top (keyboard opens), results fill the
  screen under it. With cards *and* grammar found, tabs **Alle · 🃏 Karten · 📖 Grammatik**
  (Alle shows 3 topics + "Alle N Grammatik-Treffer →", then the cards). ← or the back gesture
  closes it; the query stays for next time. A grammar result (or a 📖 chip on a found card)
  opens the topic and hides the layer; "←" there brings the search back. "… öffnen →" on a
  card closes it.
- **📖 Grammatik tab reorganised** (learner: "the grammar section is getting long"). The list
  is one short row per topic (level, title, 📅 fällig, ✏️ best, word count) with **sticky
  group chips** on top (Alle · 📅 fällig · Nomen & Artikel · Verben · …) that filter it. A
  topic opens as **its own page**: a sticky bar with ← (back to the list, or to the card /
  search it came from), the title and ‹ › for the previous/next topic, and tabs **📖 Regel ·
  ✏️ Üben · 🗂 Wörter** (an opened topic used to add ~2,400px to the page). The open topic
  lives in App.jsx (`grammarTopic`) so the back gesture closes it and returns to its row.
  A topic opened from a card chip, search or the 🎯 plan now shows on top of a running
  review / Fehlerheft / DTZ (it used to stay hidden under them); ← returns there.
- `useBackButton`: `history.scrollRestoration = "manual"` – the browser used to jump to an old
  scroll position on back; the app scrolls to what back shows itself.
- Tested in headless Chromium at 360px and 390px: no sideways scroll; search → topic → back,
  card chip → topic → back, plan → topic → back, chip inside a search result → back to the
  search.

### 2026-10-13
- **🔤 New chapter „Sprachen lernen“ (Menschen A2 · Einheit 13)** – `sprachen-lernen`, added
  2026-10-13 (🆕 banner for 3 weeks), 30 cards from the Lernwortschatz page: Aufgabe,
  Goethe-Institut, Klasse, die Nachrichten (nur Plural – note: die Nachricht = message; that
  card stays in Tourismus 2), Semester, Sprachenschule (A/CH: Sprachschule), Test, Typ,
  Lernertyp, Volkshochschule, Gegenwart, Vergangenheit; an·schauen, auf·schreiben, bewegen
  (sich), korrigieren, lösen, merken (sich), übersetzen, wiederholen, planen, verreisen (ist
  verreist); möglich (so viel wie möglich), am allerwichtigsten; and the Kommunikation box as
  phrase cards (Ich finde es wichtig, dass man …; Für mich gibt es nur einen Weg: …; Am
  wichtigsten ist für mich …; … finde ich gar nicht wichtig.). „Ich muss immer/oft …“ left
  out (no new word). *wichtig* already exists (Stadt).
  - **Moved, not duplicated:** *verlieben (sich)* and *als* from ⭐ Meine Wörter into the
    chapter (their textbook home) – `renames.json` + `npm run ids:update`; progress follows
    (checked in the browser: persoenlich::als → sprachen-lernen::als).
  - **📰 Lesen:** „Wie lernt Ana Deutsch?“ (als-clause, Lernertyp, aufschreiben, merken,
    wiederholen, Nachrichten, am allerwichtigsten, Sprachenschule) + 3 questions.
  - **Grammar (Konjunktion als)** – added to the existing topic `nebensatz` (no duplicate):
    the page's two tables (Nebensatz vor / nach dem Hauptsatz: „Als ich im vierten Semester
    war, habe ich das Stipendium bekommen.“) and „als – genau“ (one time/period in the past;
    Präteritum with sein/haben/Modalverben, else often Perfekt; immer wenn for repeated;
    wann for questions; comparative als = than). ✏️ Üben +3 (19): als vs. wenn, immer wenn,
    verb, verb after an als-clause.
  - Checked at 360/390: banner, chapter, reading text links, als tables – no sideways
    scrolling, no errors.

### 2026-10-08
- **📖 Wörterbuch (Wiktionary) in the search lookup (option C).** Under ⚡ Kurz erklärt, a
  dictionary box shows what a card would: article in the gender colour, plural (or „kein
  Plural“), verb forms (isst · aß · hat gegessen), comparison (gesünder · am gesündesten),
  word type, 🇬🇧 English, up to 2 German meanings and an example – read from German
  Wiktionary's fixed templates (`engine/wiktionary.js`). One request asks for the word as
  typed, capitalised and in lower case (fernweh → das Fernweh; essen → the verb and the
  noun; up to 3 entries). For an English word it looks up the German word the quick
  meaning found (breakfast → das Frühstück). Nothing found → no box; offline → a note.
  Source line with a link (CC BY-SA). 📌 Als Karte vorschlagen now adds the Wiktionary line
  (e.g. „das Fernweh, kein Plural (Substantiv) – wanderlust“) to the KI-Eingang entry.
  - Tests: `wiktionary.test.js` (noun, verb, several parts of speech, adjective with „am“,
    kein Plural, English-only page, markup cleanup, one request for all spellings + memory,
    missing/offline, links) with samples in Wiktionary's format. Headless Chrome at 360/390
    with fake Wiktionary/MyMemory: fernweh, essen (Nicht dabei?), breakfast → Frühstück,
    unknown word, offline, 📌 – no sideways scrolling, no errors. This environment can't reach
    Wiktionary, so the real pages are still to be checked on the phone.
- **🔍 Look up words that aren't in the app – from the search (options A + B + D + E).**
  When the search finds nothing, "Keine Treffer" is replaced by a lookup panel
  (`components/WordLookup.jsx`): „Fernweh“ ist noch nicht in der App →
  - **⚡ Kurz erklärt** inside the app: machine translation via MyMemory (the free service the
    app already uses; `engine/quickMeaning.js`): German → English, and if the word comes
    back unchanged, English → German (typed *breakfast* → *das Frühstück*). Asked once,
    700 ms after the last keystroke (typing letter by letter = one request), remembered for
    the session; MyMemory warnings/errors filtered; labelled as automatic and unchecked;
    offline → a note, the links still work.
  - **🔎 Nachschlagen** (Duden, DWDS, Verbformen, Reverso, Leo, Google – open from the start)
    and **🤖 Frag: Claude · ChatGPT · Gemini** with a question that works for a German or an
    English word (`searchQuestion`); **✨ KI fragen** in the app when the AI is on.
  - **📌 Als Karte vorschlagen** → the 📥 KI-Eingang (word + quick meaning, wish: cards), so
    the export → Claude Code workflow turns it into a card.
  - With results, a **"Nicht dabei? „…“ nachschlagen"** row at the end opens the same panel
    (the translation is only fetched then).
  - Tests: `quickMeaning.test.js` (de→en, en→de fallback, nothing found + memory, short
    input, offline, warnings), `lookup.test.js` (search question/subject). Headless Chrome at
    360/390 with a fake MyMemory: missing word, links, 📌 into the inbox, "Nicht dabei?" with
    English → German, offline – no sideways scrolling, no errors.

### 2026-10-07
- ⭐ Meine Wörter +2: *belegte Brötchen* (phrase card – sub shows ein belegtes / die belegten
  Brötchen, linked to Adjektivendungen; a noun card would make the plural trainer say „die
  belegte Brötchen“) and *belegen* (hat belegt; note: einen Kurs belegen, Der Platz ist
  belegt). No existing card had beleg-/Belag. `card-ids.json` updated.
- **Words around "Essgewohnheiten"** (the learner asked for the meaning, then for the important
  words as cards). Checked all decks first: *die Gewohnheit* (Lebensmittel & Einkaufen) and
  *das Frühstück*, *frühstücken* (Essen) already exist and were not added again.
  - ⭐ Meine Wörter +4: *die Essgewohnheit* (Pl. -en, note: mostly plural), *gewöhnen (sich)*
    (hat sich gewöhnt, note: sich gewöhnen an + Akk. → Verben mit Präposition), *gesund*
    (↔ ungesund, gesünder → Komparativ), *ungesund*.
  - 🍽 Essen +2, next to *das Frühstück*: *das Mittagessen*, *das Abendessen* (A1; notes: zu
    Mittag / zu Abend essen, das Abendbrot).
  - `card-ids.json` updated (`npm run ids:update`); search finds all six at 360/390.

### 2026-10-06
- **📖 Nebensätze mit weil, wenn, dass (Menschen A2 grammar page 46) – extended the existing
  topic `nebensatz`** instead of adding a duplicate (it already covered dass/weil/wenn/ob/als,
  verb at the end, comma, two verbs, separable verbs, weil vs. denn, dass vs. das). New:
  - table "Welche Frage? Welcher Konnektor?" – Warum? → weil, Wann? → wenn, Was? → dass with
    the page's examples (2 columns so it fits 360px);
  - table "Nebensatz zuerst: Position 1 – Position 2" + points: the clause is position 1,
    verb, verb at the comma, "dann" to start the main clause, wenn-clauses often first,
    weil/dass rarely;
  - "Noch mehr Regeln": subject right after the connector, Perfekt (…, weil ich den Bus
    verpasst habe), reflexive pronoun after the subject, short spoken answers „Weil …“ vs.
    full sentences in letters, DTZ tip (Kommunikative Gestaltung);
  - summary mentions "Verb, Verb"; 2 more examples.
  - ✏️ Üben: 6 new questions (16 now) on word order: modal + infinitive, verb, verb after a
    wenn-clause, separable verb, Perfekt, sich, dass/das. None uses the answers of the
    book's exercises 1 and 2. Checked at 360/390: no table past the edge.
- **🗣 DTZ-Training step 3: Sprechen + banner.** The start-screen banner now reads
  "🎓 DTZ-Prüfungstraining · Hören · Lesen · Schreiben · Sprechen"; the DTZ home explains all
  four parts and the overall result (Sprechen + Hören/Lesen or Schreiben at the same level).
  - Re-read the oral exam (g.a.s.t. Übungssatz 1: flow, task sheets, criteria; handbook
    7.1.2.4 point table) → `docs/DTZ_FORMAT.md` "Sprechen content".
  - **Content** (`src/data/exam/dtz-sprechen.json`, all new): Teil 1 keywords + a model
    introduction + 12 follow-up questions with model answers; Teil 2 six described photos
    (Wochenmarkt, Wartezimmer, Restaurantküche, Park, Umzug, Geburtstagsfeier), each with
    3 A2 + 3 B1 questions and a model description; Teil 3 five planning tasks
    (Abschiedsfest im Kurs, kranke Kollegin besuchen, Sommerfest im Haus, Geschenk für
    einen Kollegen, Ausflug mit Kindern) with notes and a 10-line A/B dialogue; useful
    phrases per Teil; English for everything.
  - **Trainer** (DTZ home → "🗣 SPRECHEN"): Teil 1 / Teil 2 (choose a photo) / Teil 3 (choose
    a task) to practise, or **🎙 Mündliche Prüfung simulieren** (1A + 2 questions, a photo +
    2 A2 + 1 B1 questions, a planning talk; ~16 min clock; no examples; the question text
    hidden – listen first; back gesture asks before cancelling). The phone's voice is the
    examiner (male voice) and the partner (second female voice, higher pitch); 🔊 repeats.
    Per turn: **🎙 Aufnehmen** (stays in memory, ▶ play back), optional **📝 Sprechen →
    Text** (Google speech recognition, off by default, privacy note at the switch,
    transcript editable), 💡 Beispiel and 💬 Nützliche Sätze in practice.
  - **Rating:** with a transcript, ✨ in-app AI ("🗣 Bewerte meine Antworten") or the
    Claude/ChatGPT/Gemini websites with a ready request (per-Teil task completion,
    Korrektheit, Wortschatz, mistakes table, better B1 versions, tips). The simulation ends
    with all recordings/transcripts and a self-rating on the 9 official criteria (points
    shown per step, e.g. Teil 3 max 20) → x/100 → A2 (35) / B1 (75), saved to the DTZ
    results.
  - Tests: `speaking.test.js` (content structure, A/B dialogue order, turn building for
    each Teil and the simulation, weights = 100, thresholds, AI prompt). Headless Chrome at
    360/390 with a fake microphone, a fake voice and a fake recogniser: banner, Teil 1
    (examiner speaks, record → player, transcript, example, rating links), Teil 2 (photo,
    2B lead-in, level tag), Teil 3 (partner voice), full simulation (13 turns, back asks,
    self-rating 64/100 A2 saved) – no sideways scrolling, no errors.
- **✍️ DTZ-Training step 2: Schreiben.** Re-read the official format (handbook 6.3.3 and the
  g.a.s.t. Übungssätze): choose Aufgabe A or B, situation + 4 Leitpunkte, Anrede + Gruß,
  30 min; 4 criteria × 0–5 points, A2 from 7, B1 from 15 of 20. Format added to
  `docs/DTZ_FORMAT.md`.
  - **Content** (`src/data/exam/dtz-schreiben.json`, all new): 4 pairs – Absage
    Geburtstagsfeier (du) / Aufzug kaputt (Hausverwaltung); Kind krank (Kita) / Urlaub
    beantragen (Chef); Hilfe beim Umzug (du) / Anmeldung Computerkurs (VHS);
    Zahnarzttermin absagen / Reklamation Wasserkocher. Each with English, a B1 model
    answer split by Leitpunkt (85–111 words, with English) and 6 useful phrases.
  - **Trainer** (DTZ home → "✍️ SCHREIBEN" → Satz 1–4): both tasks side by side, then
    **📝 Prüfung** (30-min clock with ⏸, no help, handed in at 0:00) or **✏️ Üben** (no
    clock, 💬 Nützliche Sätze, 🇬🇧 English, live checklist). Leitpunkte to tick. Live
    checklist (`writing.js`): Anrede (formal vs. personal), comma after it,
    geehrte/geehrter and Liebe/Lieber with Frau/Herr, Gruß, du in a formal text, linking
    words, word count. Drafts are saved per task (`dtzWriting:v1`, in the backup).
  - **After "Abgeben":** the text, checklist, **📄 Musterlösung** (per Leitpunkt, English on
    request), **rate it** – ✨ in-app AI ("📝 Bewerte meinen Text", follow-ups for
    mistakes / B1) or the Claude / ChatGPT / Gemini websites with a ready request (task,
    Leitpunkte, text, official criteria; asks for points, mistakes table, corrected
    version, tips) – and **self-rating** on the 4 criteria with short descriptions
    (Aufgabenbewältigung pre-filled from the ticked points) → x/20 → level; saved to the
    DTZ results (shown with A2/B1 colour). "✏️ Weiter bearbeiten" / "🗑 Neu anfangen".
  - Tests: `writing.test.js` (every task's format, every model answer passes the checklist
    and is 70–140 words, checklist cases, thresholds, AI prompt). Headless Chrome at
    360/390: choose, practise with mistakes → warnings, draft kept, hand in, model answer,
    self-rating 10/20 A2 saved, exam clock runs out at 30:00 → handed in, formal-letter
    warnings (geehrte, du), AI review in the app with a fake Gemini, back gesture – no
    sideways scrolling, no errors.
- **📥 KI-Eingang – AI answers into the app (options A + D of the brainstorm).**
  - In the KI chat, under each answer: **"📌 Für die App vorschlagen"** → chips for what
    should go in (🃏 Karten, 📖 Grammatik-Text, ✏️ Übungen, 💡 Sonstiges) + a note → saved in
    the inbox (`aiInbox:v1`, in the backup; no secrets). The answer shows "📌 im KI-Eingang".
  - **"📥 KI-Eingang · n"** button at the bottom (when the AI is on or the inbox has
    entries) opens the inbox (`components/AiInboxModal.jsx`): entries (title, time,
    source, wants; tap = answer + 🗑), **"＋ Text einfügen"** for answers from the
    Claude/ChatGPT/Gemini websites, export of all entries as one Markdown file via
    **📤 Teilen** (Android share sheet; `.md`, else `.txt`, else text, else download),
    **⬇ Datei** or **📋 Kopieren**; exported entries get "📤 exportiert" and
    **"🗑 Exportierte löschen"** clears them after Claude has worked them in.
  - The file (`engine/aiInbox.js` `inboxMarkdown`): instructions on top, entries oldest
    first with source, wishes, note, question, and the answer **quoted** (its own headings
    can't break the structure).
  - **Workflow for Claude Code sessions:** `docs/ai-inbox/README.md` (check correctness,
    A2, duplicates → add in the app's formats → report ✅/✏️/❌ per entry → archive in
    `docs/ai-inbox/done/`); CLAUDE.md points to it.
  - Tests: `aiInbox.test.js` (add/cap/parse/mark/remove, Markdown export). Headless Chrome
    at 360/390: save from the chat, paste an entry, export via share/file/copy, delete
    exported, back gesture – no sideways scrolling, no errors.
- **🔒 AI key lock + 🤖 Frag ChatGPT / Gemini.** The learner wanted the key safe even when
  someone else holds the phone.
  - **Encrypted keys** (`engine/aiVault.js`): a random data key (AES-GCM) encrypts the API
    keys; it is stored wrapped by the learner's **password** (PBKDF2-SHA-256, 600 000
    rounds, min. 6 characters) and, if chosen, by the **fingerprint / screen lock** (a
    passkey on the phone; its WebAuthn PRF secret only comes out after the phone checked
    the fingerprint; HKDF → AES key). Unlocked only in memory; locks after 15 min without
    AI use, on "🔒 Jetzt sperren", or when the app closes. The plain key is read from the
    vault per request and never kept in React state or storage.
  - **Settings** (`components/AiKeySection.jsx`): first time = key + password twice +
    "👆 Auch mit Fingerabdruck" → "🔒 Sicher speichern". After that the key is **never shown
    again** (only "…1234"). Locked: 👆 / password unlock (`AiUnlock.jsx`), "Passwort
    vergessen? → löschen und neu eingeben". Unlocked: replace/remove a key, add a key for
    the other provider, fingerprint on/off, change password, lock now, delete all.
  - **Chat**: while locked, the unlock panel replaces the questions.
  - **Old clear-text keys** (first version, same day) are found on load: settings show
    "⚠️ ungeschützt" and "🔒 Jetzt schützen"; the AI stays unusable until they are locked away.
  - **Links**: under a flipped card / grammar topic, "🤖 Frag: Claude ↗ ChatGPT ↗ Gemini ↗"
    (ChatGPT `chatgpt.com/?q=` fills in the question; Gemini has no such link – the
    question is copied and the note says to paste it). "✨ KI fragen" (in-app) sits next to
    🔎 Nachschlagen.
  - Tests: `aiVault.test.js` (nothing readable stored, wrong password, idle lock, replace
    keys, change password, fingerprint with a fake phone – secret at creation or on first
    use –, unsupported phone, cancelled, locked actions), `ai.test.js` (vault in settings,
    clear-text migration), `lookup.test.js` (site links). Headless Chrome at 360/390 on
    `http://localhost` with Chrome's virtual authenticator (PRF): setup with fingerprint,
    chat, lock → fingerprint unlock, fingerprint refused, wrong/right password, add Claude
    key, reload = locked, clear-text migration, delete all, Gemini copy note – storage never
    holds a key in clear, no sideways scrolling, no errors.
- **🤖 KI-Assistent (Phase 3 – AI), off by default.** Footer button "🤖 KI-Assistent: aus/an"
  opens the settings: on/off switch, provider **Gemini** (free tier with a daily limit;
  Google may use free-tier prompts – the settings say so) or **Claude** (prepaid; Opus 5.5
  default, Sonnet 5.5, Haiku 4.5 with prices and ≈ cost per question), the learner's own
  API key (show/hide, delete, "Schlüssel holen" link), safety notes.
  - **Key only on the phone:** stored under `DEVICE_ONLY_KEYS.AI` (`aiAssistant:device:v1`),
    deliberately outside `STORAGE_KEYS`, so it is never in the backup file and a restore
    doesn't touch it (tested). Calls go straight from the phone to Google/Anthropic.
  - **Switched on**, "✨ KI fragen" appears next to 🤖 Frag Claude under a flipped card and a
    grammar topic. It opens a chat (`components/AiChat.jsx`): nothing is sent until the
    learner taps "📖 Erklär mir …" or types a question; the answer streams in (■ Stopp),
    follow-up chips, 📋 Kopieren, ↻ Nochmal after an error, ≈ cost per answer and in total
    for Claude, at most 10 questions per chat. Back gesture closes settings, then the chat.
    Off again: no button, nothing sent; the free links stay.
  - Claude: official `@anthropic-ai/sdk`, loaded only when the first question is sent,
    `effort: "low"`, server-side fallbacks (`fallbacks: "default"`) on Opus/Sonnet 5.5,
    refusals and typed errors shown in German (bad key, empty credit, rate limit, offline).
    Gemini: REST streaming (`gemini-flash-latest`, `gemini-flash-lite-latest`), key in the
    `x-goog-api-key` header, not the URL; 429/404/400 explained in German.
  - Answers render a safe mini-Markdown (`engine/aiText.js`: headings, lists, small tables,
    bold/italic/code – never HTML from the answer).
  - Tests: `ai.test.js` (settings off by default, key not in backup + survives restore,
    Claude params, Gemini SSE parsing + streaming with a fake fetch, errors, nothing sent
    while off), `aiText.test.js`, `lookup.test.js` (subjects). Headless Chrome at 360/390
    against fake Gemini and Claude servers (real SDK): settings, chat, follow-up history,
    429 and 401 messages, back gesture, grammar topic, switch off – no sideways scrolling.
    The app file grew from 300 to 366 kB gzipped (the Claude SDK).
- **⏸ Pause for audio + scrolling to what opens** (learner: no pause, Stopp starts over; on the
  phone a tapped tab or section opens below the screen).
  - **Audio:** 🎓 DTZ Hören and 📰 Lesen Vorlesen get ▶ / ⏸ Pause / ▶ Weiter / ⏹ Stopp and
    "Satz 3/8" (`components/AudioControls.jsx`). `engine/speech.js` `createPlayer` speaks one
    sentence at a time (`sentencesOf` keeps "1. Juni", "Dr. …", "z. B." together), so Weiter
    repeats the cut-off sentence and goes on – Android's own speechSynthesis.pause() is
    unreliable. Speech cut off by the phone (a call) becomes a pause. In a simulation a text
    may be paused; after it ends or is stopped it still counts as heard once. Single-word 🔊
    buttons are unchanged; tapping one pauses a text being read, which keeps its place.
  - **DTZ simulation ⏸** in the timer bar: the clock stops, a running Hörtext pauses, the tasks
    are hidden (not removed, so the paused text keeps its place) until "▶ Weiter".
  - **Scrolling:** the ten mode tabs sit at the bottom of a phone's first screen. Tapping a tab,
    "✓ Fertig" under 📚 Themen, a chapter's "Öffnen →" or "← Zurück" from Grammatik now brings
    the tab row to the top (not when it already is); 🎓 DTZ, a 🎯 plan step (Wiederholen, Neue
    Wörter, Fehlerheft), a 📰 text and DTZ views/"Nochmal"/next part scroll to the view itself
    (before, `scrollTo(0, 0)` showed the app header instead). A word's card that opens under a
    tapped word (📰 Lesen, Grammatik words, search, Fehlerheft) scrolls into view if it's
    off-screen (`components/Reveal.jsx`).
  - Tested at 360/390px with a simulated voice: pause → Satz 3/5 → Weiter repeats sentence 3;
    Stopp starts over; simulation clock frozen while paused and running after; tab/DTZ/text
    land at the top; no sideways scroll, no errors. `engine/speech.test.js` (10 tests).
- **🎓 DTZ-Prüfungstraining, step 1: Hören + Lesen.** The learner's exam is the DTZ (integration
  course). Read the official sources once the learner allowed www.bamf.de, www.gast.de,
  www.klett-sprachen.de and www.telc.net in the environment (`curl` works; WebFetch still
  refused): the BAMF/Goethe/telc DTZ handbook and g.a.s.t. Übungssatz 1 + 2 (2023). Format
  written down in **`docs/DTZ_FORMAT.md`** (parts, item numbers, task types, scoring, rules
  for new sets – nothing official is copied into the app).
  - **Set 1** (`src/data/exam/dtz-sets.json`): 45 original items – Hören 4 Ansagen, 5 radio
    texts, 4 conversations (richtig/falsch + a/b/c), 3 opinions on Homeoffice (a–f);
    Lesen: Klinikum signpost, 8 adverts with one X, 3 texts (bus line, Hausverwaltung email,
    Kita letter), library leaflet, formal letter to the VHS with 6 gaps. Each item has an
    English reason quoting the deciding German words; answers spread over a/b/c, 5 richtig /
    5 falsch. `examContent.test.js` checks numbering 4+5+8+3 / 5+5+6+3+6, answers, the X
    rule, Teil 4 sentences, gap markers.
  - **Trainer** (`modes/exam/`, button "🎓 DTZ-Prüfungstraining" under the tabs): practise
    one Teil (audio as often as wanted, "Auswerten" → ✓/✗, reason, "Hörtext lesen"), or
    simulate Hören + Lesen (70 min) / only Hören (25) / only Lesen (45) with a sticky timer –
    each Hören text plays once, at 0:00 the part moves on, result x/45 → unter A2 / A2 (20)
    / B1 (33) with a full review. Lesen Teil 5 shows the chosen word inside the letter.
    Hören is read by the phone with different voices/pitch per speaker (`speakLines`).
    Last 50 results saved (`dtzResults:v1`, in the backup). Back gesture: from a Teil or
    simulation to the overview (asks before dropping a running simulation), then closed.
  - Links to the free official Übungssätze on the overview. Help (❓) updated in 6 languages.
  - Tested at 360/390px (timer fast-forwarded with Playwright's clock): practice + review,
    X in Lesen 2, gaps in Lesen 5, Hören → Lesen at 25:00, result and saved history, back
    gesture; no sideways scroll, no errors. 249 tests.
- **Satzbau: "↺ Rückgängig"** after "Meine Reihenfolge ist auch richtig" (the learner tapped it
  by mistake): shows "Deine Reihenfolge: …" and takes the point back – the sentence returns
  to the round's mistakes – until "Weiter". (That button never saved anything beyond the
  round; Satzbau stores nothing.) Tested at 360/390px: accept → 1/1, undo → 0/1, the
  sentence is in "Fehler üben".
- **Learning audit, phase 2:**
  - **🎯 Heute lernen** (`engine/dailyPlan.js`, `components/DailyPlan.jsx`) replaces the
    "Heute fällig" and Fehlerheft banners: one card with four steps – 📅 due reviews,
    🆕 new words (daily goal 10, "Ziel ändern" → 5/10/15/20; unseen cards from the selected
    chapters first, then the rest in chapter order), 📕 Fehlerheft (entries not yet answered
    right today), ✏️ one grammar topic (the most overdue, else the next one never practised).
    Done steps show ✅; the card folds (remembered for the day). Not knowing a word on its
    first look in the new-words session doesn't go into the Fehlerheft.
  - **📅 Grammar topics come back** (`engine/grammarReview.js`): finishing a topic's ✏️ Üben
    schedules it – ≥ 80% → 3, 8, 20 … (max 60) days, else tomorrow (`grammarReview:v1`).
    "📅 fällig" on the topic header and "📅 N heute fällig" at the top of the Grammatik tab.
  - **✏️ Üben: 5 → 10 questions per topic** (145 new, 290 in total), each with English and a
    reason in both languages; no item where two options are correct German; 5 first drafts
    repeated sentences from their own topic and were replaced (the test caught them).
  - **🧩 Satzbau** (new tab, `modes/satzbau/`): the words of a card's example sentence
    (4–10 words, ~1,200 sentences) as chips; the first word is given, tap to build, tap to
    take back. Wrong order → the right sentence (🔊) and "Meine Reihenfolge ist auch
    richtig" for the cases where German allows both. Summary with "Fehler üben".
  - **📰 Lesen** (new tab, `modes/reading/`, `data/reading/texts.json`): 31 short A2 texts,
    one per chapter (all 28 textbook chapters + Kleidung, Verkehr, Haushalt), 450 linked
    words that open their card under the paragraph, 🔊 Vorlesen, 🇬🇧 translation per
    paragraph, 3 questions (richtig/falsch + multiple choice), best score kept
    (`readingScores:v1`). Back gesture returns from a text to the list.
  - Tabs: ten in two rows of five; count badges sit on the corner. Help (❓) mentions the
    new parts in all six languages.
  - Tested at 360/390px: plan steps (new words counted, grammar round → schedule → due chip,
    folding), Satzbau round, a text with a word card and the questions, back gesture, tab
    labels not clipped; no sideways scroll, no errors. 243 tests.
- **Old repo now points here** (learner's OK): `anooppzz/deutschflashcards` got a
  `CLAUDE.md` on `main` (051d074) saying the repo is retired and to work in
  `deutschflashcards-personal` – new chats open in the old repo by default and edited the
  old app on 2026-10-05. Its own code is unchanged.
- **Why the Essen & Mengen update "didn't show":** the other session's commit (ed46532)
  was on `main` and deployed green. Two likely reasons it wasn't visible: (1) new chapters
  aren't ticked under 📚 Themen automatically; (2) the installed app's service worker
  fetched the page through the browser cache, which GitHub Pages lets keep a page for
  10 minutes. Fixes: `sw.js` now fetches the page with `cache: "no-cache"` (CACHE v2);
  a **🆕 Neues Kapitel** banner (chapters with `"added"`, for 21 days, until opened or
  dismissed); **"Version <date> · <commit>"** at the bottom of the app. CLAUDE.md now opens
  with "Where to work" (personal repo only, how to verify a deploy, `added` for chapters).
- **Learning audit, phase 1:**
  - **📕 Fehlerheft** (`engine/mistakes.js`, `modes/mistakes/MistakeBook.jsx`): every
    wrong answer – Artikel, Quiz, Reverse, Hören, Lücke, Formen, "Nicht gewusst" in
    reviews, and ✏️ Üben grammar questions – is collected (`mistakes:v1`, in the backup).
    It leaves the list after right answers on 2 different days; a new mistake restarts
    the count. Start screen banner "📕 Fehlerheft · N Einträge"; inside: "▶ Wörter
    wiederholen" (review session), each word opens its card, grammar questions are
    practised right there with their topic shown. Back gesture closes it.
  - **🎧 Hören** in Reverse (toggle 📖 Lesen / 🎧 Hören, remembered): the phone says the
    word, the learner types it; 🔊 Nochmal, 🐢 Langsam (rate 0.6), 💡 Bedeutung zeigen.
    Punctuation doesn't count, the article does. Only cards with one clear spoken
    answer (no …, /, optional brackets). No voice → the meaning shows with a hint.
  - **🔎 Nachschlagen + 🤖 Frag Claude** (`components/LookupLinks.jsx`,
    `engine/lookup.js`): under every flipped card – Duden, DWDS, Verbformen, Reverso,
    Leo, Google – and at the end of every grammar topic (Google, YouTube). Frag Claude
    opens claude.ai in the learner's own account with an A2 question about the word or
    topic (card meaning + example included) and copies it too. All free; nothing runs
    in the app, so nobody can use the learner's quota.
  - New tests for the Fehlerheft, lookup links, Hören checks and the 🆕 banner (226 in
    total). Tested at 360/390px: banners, card links, Hören, wrong answers in
    Artikel/Reverse/grammar → Fehlerheft (3 entries), its grammar round, review from
    it, back gesture; no sideways scroll, no errors.

### 2026-10-05
- **Chapter "Essen & Mengen"** 🥗 (`essen-mengen`, Menschen A2 · Einheit 12, Lernwortschatz
  page): 36 cards – Essen und Getränke, Mengen, weitere wichtige Wörter, each with an example.
  The page names no chapter title, so the label is by content. A/CH variants in `sub`
  (*das Gericht* · A: die Speise, *das Huhn* · CH: das Poulet, *die Limonade* · CH: das
  Süssgetränk, *preiswert* · A/CH: günstig). Reading notes: the book prints *vorbereiten
  (sich)* without the dot – it is separable, so the card is *vor·bereiten (sich)*. No
  duplicates: *der Braten* (Essen) is the noun, *braten* the new verb; *rund* here means
  "around, approximately" (the shape card stays in Farben & Dinge); *wenn, dann* stay in
  Meine Wörter and *wenn …, dann …* is the construction as a phrase card (→ Nebensätze).
  *doppelt so viele* → Komparativ (so … wie).
- **Artikel mode: der/die nouns can be answered.** *der/die Bekannte, Verwandte,
  Angestellte, Erwachsene* (and now *Deutsche*) had no right answer – the tap was compared
  with the literal "der/die" – and the question showed "der/die …", giving it away. Either
  article now counts (`isArticleCorrect` in `engine/validation.js`, used for the buttons,
  the ✓ and the score), the question shows the word without "der/die", and the summary
  strips it too. `genderColor()` (constants/colors.js) gives these nouns the colour of their
  first article in Artikel, Karten, Reverse, Lücke and the card badge (was no colour).
  +3 tests. Checked at 360/390px: tapping der and die both say Richtig!, no sideways scroll.

### 2026-10-04
- **Phone fixes from testing the installed app:**
  - **Back gesture stays in the app** (`engine/useBackButton.js`): Android back / browser back
    now steps back one layer – welcome/help/backup window → language picker → grammar page
    opened from a card → search → review → topic picker → Karten tab – and only leaves
    the app from Karten. Works by keeping one history entry while there is somewhere to go
    back to (removed again when you get back to Karten by tapping).
  - **"← Zurück" is orange** (was grey on dark grey) and a bit bigger.
  - **Swipe between cards** (`components/Swipeable.jsx`): swipe left = next, right =
    previous, in every deck and the mixed view. A tap still flips; up/down still scrolls.
  - **Wortgitter fits the screen:** cells are sized from the available width (14–38px), so
    the whole grid is visible at 360px and long words can be dragged end to end.
  - **"Deine Wörter" opens the card:** tapping a word under a grammar topic shows its full
    card right below it (flip, 🔊, ✓ Gekonnt, chips) plus "… öffnen →" to its chapter.
  - Tested at 360/390px with simulated touch: swipe, tap, vertical scroll, every back step,
    word card + chapter link, no sideways scroll, no errors.
- **Code tidying 4/4 – lint 57 → 0 warnings:** 22 unused `catch (e)` → `catch`; 4 unused
  imports; 31 effect-dependency warnings fixed by giving the effects plain values (cardDeck,
  cardFront … instead of `card && card.front`) in Artikel, Quiz, Reverse and FlipCard;
  Wortgitter sizes moved out of the component; ErrorBoundary resets via
  getDerivedStateFromProps instead of setState in componentDidUpdate. Rule now: 0 warnings.
  Re-tested in the browser: all decks vs the previous build, help texts, Artikel / Quiz /
  Reverse / Karten in English and Albanian, Formen, all 29 grammar exercise sets, review.
- **Code tidying done** (steps 1–4 above). App.jsx 1,932 → 1,405 lines.
- **Code tidying 3/4 – progress survives renames:** `src/data/renames.json` (old id → new id,
  or null for a deletion) is applied when progress loads (`engine/renames.js`). It starts
  with the four real renames found in git history, so that practice comes back: three
  restaurant cards reworded on 2026-09-24 (Verzeihen Sie. / Stimmt so. / Einen Moment,
  bitte.) and *streiten* moved from Meine Wörter to Firma & Produkte. `src/data/card-ids.json`
  snapshots all 1,194 ids; `cardIds.test.js` fails when a card disappears without a rename
  entry or the snapshot is stale (`npm run ids:update`). New rule 6b in CLAUDE.md. +6 tests.
- **Code tidying 2/4 – help out of App.jsx:** the 56 help/welcome texts (6 languages) are
  now `src/data/help.json`; WelcomeModal / HelpModal live in `components/HelpModals.jsx`;
  a stale comment about an abandoned translation approach is gone (chain.js documents the
  real one). App.jsx 1,690 → 1,400 lines. Welcome and help windows compared with the
  previous build in English, Ukrainian and German: identical text.
- **Code tidying 1/4 – one deck view:** the five copy-pasted deck screens (Irregular, Nicht
  trennbar, Haushalt, Verkehr, Kleidung) and the chapter view are one `DeckView`, driven by
  configs in `modes/cards/deckViews.js` (banner, filter by type or vowel group, colour,
  badge, 💡 tip). 20 useState and ~230 lines gone from App.jsx (1,932 → 1,690). Compared
  against the previous build: same cards, banners, chips, counters and tips in 7 decks.
  Side effects: ← → arrow keys now work in chapters too; search "… öffnen →" now really
  opens the found card (it always opened the chapter's first card); the card back no
  longer shows the previous card's meaning for a moment after "next".
- **✏️ Üben in every grammar topic:** 145 multiple-choice questions (5 × 29 topics) in
  `src/data/grammar/exercises.json`, after the examples. One question at a time, options
  shuffled every round, ✓/✗ with a one-line reason + the sentence in English, "↻ Nochmal".
  Best score per topic saved (`grammarScores:v1`, part of the backup) and shown on the topic
  header (✏️ 5/5, green when perfect). 45 questions first repeated a sentence shown in their
  own topic – rewritten, and a test now prevents it. All 29 topics played through at 360px.
  `src/modes/grammar/GrammarExercises.jsx`; +3 content tests.
- **Data cleanup** (audit item 6):
  - Nouns: 46 old-format plurals got the "Pl." prefix ("-n · …" → "Pl. -n · …"); 61 empty
    or plural-less notes got the real plural or "kein Plural" (Wetter, Milch, Geld, Gepäck …;
    Kaffee → Pl. -s · "Zwei Kaffee, bitte!"; Papier → "die Papiere = Dokumente"; das Glas as
    material vs Trinkglas ¨-er); months say "Monat". Every noun now has plural information
    except Ostern / Weihnachten. The duplicates that disagreed (das Glas, das Wetter, die
    Post, der Moment) now agree. The plural trainer grew from 435 to 492 nouns.
  - Adjectives: 33 got a natural opposite (neu ↔ alt, leer ↔ voll, pünktlich ↔ unpünktlich,
    sonnig ↔ bewölkt …); colours and adverb-like words stay without.
  - Scan of all cards at 360px after the change: none overflows.
- **🔁 Formen trainer** (new mode tab; 8 tabs = two even rows of four, Grammatik no longer
  spans two): Perfekt | Plural switch (remembered, `formsKind:v1`).
  - Perfekt: pick hat / ist (+ sich for reflexive verbs), type the Partizip II. 225 verbs
    across the app – read from each card's sub ("hat gekauft", "fuhr · ist gefahren");
    phrases like "hat Musik gehört" are skipped.
  - Plural: "die ___" – 435 nouns, built from "Pl. -en / ¨-e / -" etc. (umlaut on the last
    a/o/u/au, capitals too: Arzt → Ärzte); skipped: kein/nur Plural, "-e/-s" alternatives.
    All 435 plurals and 225 Perfekt forms were listed and checked by hand.
  - Feedback names what was wrong ("Hilfsverb + Partizip"); round of 15 like Artikel (new
    cards first, then due ones); every answer is a real review; summary with "Fehler üben".
  - `src/modes/forms/` (buildForms.js +8 tests, FormsTrainer.jsx); help text lists all modes.
- **Reverse mode checks the article:** a noun shown with der/die/das must be typed with the
  right one – "✗ Falscher Artikel" / "✗ Artikel fehlt" on the card, "(Artikel!)" / "(ohne
  Artikel)" in the summary; *der/die* nouns accept either. Placeholder says "mit Artikel …"
  for nouns; input 16px (no iPhone zoom). `checkReverseAnswer` in `engine/validation.js`.
  Fixed on the way: *der/die Angestellte* could never be answered right, and *an·rufen*
  needed the dot; reflexive "(sich)" is optional now. +7 tests (`validation.test.js`).
- **Four grammar topics (Verben):** order now Präsens · Trennbare Verben · Imperativ · Perfekt ·
  Präteritum · Modalverben · Konjunktiv II · Reflexive · Verben mit Dativ · Verben mit Präposition.
  - *Trennbare Verben* (A1): where the prefix goes (6 sentence types), 12 prefixes, stress
    trick, ge in the middle, trennbar vs untrennbar, ⚠️ forgotten prefix, no split in
    Nebensatz. Rule: new `frontPattern` (separable prefix, with or without ·) except
    *antworten*, *zusammen zahlen*; plus the inseparable deck for the contrast → 54 words.
  - *Imperativ* (A1): du/ihr/Sie/wir table, du-form table (nimm, lies, fahr, arbeite, ruf …
    an, beeil dich), sein (sei/seid/seien Sie), bitte/mal, ⚠️ Sie never dropped, no umlaut.
    4 words (lassen, lass uns, Entschuldigen Sie, Verzeihen Sie).
  - *Verben mit Dativ*: 14 dative-only verbs with examples, Dativ + Akkusativ verbs, "back to
    front" gefallen/fehlen, word order of two objects, ⚠️ helfe dich, fragen/anrufen = Akk.
    23 words.
  - *Verben mit Präposition*: 14 verbs with case, wo(r)-/da(r)- vs person, auf/über = Akk.,
    ⚠️ warten für, denken an vs nachdenken über. 19 words; 10 verb cards got a back-of-card
    note with their preposition (warten auf, denken an, sich freuen auf/über …).
  - Tests: separable rule (+2), one exact-link test updated.
- **Grammar topics "Präteritum: war, hatte (und Modalverben)"** (`praeteritum`, after Perfekt)
  **and "Konjunktiv II: würde, hätte, wäre, könnte"** (`konjunktiv-2`, after Modalverben):
  - Präteritum: sein/haben/werden table, modal verbs (incl. möchten → wollte), how to
    remember (ich = er, spoken: sein/haben/modals → Präteritum, rest → Perfekt), other verbs
    in texts (-te, ging/fuhr/kam), ⚠️ hatte ≠ hätte, war ≠ wahr. Links: the irregular deck
    (rule) + 13 cards (haben, wissen, werden, dafür/dagegen sein, reiten, streiten, modals).
  - Konjunktiv II: forms of würde/hätte and wäre/könnte (two tables so they fit 320px),
    what for (polite, ordering, wishes, advice with sollte, suggestions, unreal wenn), how to
    form (würde + Infinitiv; own forms for haben/sein/modals; Präteritum + Umlaut trick;
    möchte), politeness ladder, ⚠️ hätte ≠ hatte, würde ≠ wurde. Links: 5 restaurant
    phrases, 2 Firma phrases, haben, können, möchten, werden (11).
  - Two link tests updated (irregular verbs and *können* now also link to these topics).
- **Grammar topics "Kasus: Nominativ, Akkusativ, Dativ"** (`kasus-ueberblick`, Nomen &
  Artikel) **and "Adjektivendungen"** (`adjektivendungen`, Adjektive, before Komparativ):
  - Kasus: one sentence with all three cases, der/die/das and ein/kein/mein tables by case,
    personal pronouns Nom/Akk/Dat, how to remember (only masculine changes in Akk; Dativ
    signals -m/-r; Dativ plural -n), what decides the case (subject, sein, most verbs,
    Dativ verbs, geben + Dat + Akk, prepositions), ⚠️ *es gibt* + Akk, *sein* + Nom.
    Linked: the 19 Dativ/two-object verbs already tagged for Fragewörter + helfen, geben,
    gehören, gefallen (21 words).
  - Adjektivendungen: ending tables after der/die/das, after ein/kein/mein and with no
    article; example table (der Rock / die Jacke / das Kleid); how to remember (5 × -e, else
    -en; ein-words: adjective shows the gender; no article = der/die/das endings); watch
    out (no ending after sein, teuer → teures, prima/lila/rosa/orange, comparatives too);
    ⚠️ einen neuen Rock. Every adjective card links (93), except adverb-like ones.
  - Link rules got `except` (card fronts to skip), +1 test; three tests that used an
    adjective as an "unlinked" example now use other cards. Tables fit 360/390px.

### 2026-10-01
- **19 cards from the reflexive pages** (learner: "Add cards too"):
  - Meine Wörter +7: duschen, rasieren, schminken, vor·stellen, verlieben, beschweren,
    küssen (all "(sich)", "hat sich …" → link to Perfekt + Reflexive Verben; now 25 words).
  - Firma & Produkte +12 Kommunikation phrases (Menschen A2 p. 66): *Ich finde es schön,
    dass …*, *Ich bin froh, dass …*, *Ich denke, dass das eine gute Idee ist.*, *Am besten
    gefällt mir, dass …*, *Den/Das/Die … würde ich gern kaufen.*, *Ich würde gern in der
    Firma arbeiten, weil …*, *Herzlichen Glückwunsch zum Jubiläum!*, *Wir wünschen /
    gratulieren / danken Ihnen …*, *Wir hoffen, …*, *Wir bedanken uns für …*. Not added:
    *Meiner Meinung nach …* (card exists), *Alles Gute* / *Viel Glück* (exist).
  - FlipCard: the back face reserves room for ✓ Gekonnt / ↻ Üben (a long back ran under
    them). Scan of all 1,164 distinct cards at 360px: none overflows.
- **Reflexive Verben extended** from two pages the learner sent (grammar book ch. 31
  "Sie wäscht sich – Reflexive (und reziproke) Verben" and Menschen A2 p. 66 Grammatik):
  pronoun table now *waschen* incl. *man*; "mich/dich/uns/euch = accusative pronoun, only
  3rd person *sich*"; new table *Typische reflexive Verben* (waschen, duschen, rasieren,
  schminken, anziehen, vorstellen …); new section *Reziprok: sich = einander* (küssen,
  kennenlernen, verlieben, treffen, streiten; plural only; *gegenseitig*); *Sie wäscht sich*
  ↔ *Sie wäscht das Baby*; noun subject *Heute freut sich mein Bruder*; *weil er sich
  geärgert hat*; 4 more preposition verbs (entschuldigen bei, treffen mit, beschweren über,
  verlieben in). *treffen* and *kennenlernen* tagged (17 words linked). Fits 360/390px.
- **Backup and installable app** (audit item 2):
  - "💾 Fortschritt sichern & App installieren" (footer) opens a window: download a backup
    file (`deutsch-flashcards-backup-YYYY-MM-DD.json`: progress, streak, settings, own
    translation corrections – not rebuildable caches, never other sites' keys on the shared
    github.io origin), load one back (checks it, asks before replacing, reloads), and how to
    install (button on Android/Chrome, Share → Home Screen steps on iPhone).
  - Reminder line under the streak once 20+ cards have progress and there's no backup from
    the last 14 days. Saving a backup also asks the browser to keep storage persistent.
  - PWA: `public/manifest.webmanifest`, icons (flashcard with the German flag), `sw.js`
    (works offline; the page is fetched network-first so new deploys show up immediately).
    Registered only on https/localhost – the downloaded HTML file (file://) is unchanged.
  - Tested: save → file contents, bad file → error, restore on an empty "new device" →
    25 cards + Heute fällig back, offline reload, file:// build. Install prompt itself
    can't fire in headless Chrome, so that button is untested.
  - `src/engine/backup.js` (+6 tests), `src/engine/pwa.js`, `src/components/BackupModal.jsx`.
- **Phone layout, saved selection, "Heute fällig"** (audit item 3):
  - The 31 topic chips fold into one row "📚 Themen · 👕 Kleidung ▾"; tap to open, "✓ Fertig"
    to close. The language buttons fold into a flag button at the top left (closes after
    picking). The "A1 / A2 · tap to flip" hint line is gone (the footer says the same).
    The first card now starts at y≈595px instead of ≈1150px (360/390px phones).
  - Selected topics and the study mode are saved (`tabs:v1`, `mode:v1`) and restored on
    reload; unknown chapter keys are dropped.
  - "📅 N Karten heute fällig · Wiederholen →" banner under the streak: every studied card
    whose review date has come, from all decks, most overdue first, 20 per session. Flip,
    then "✗ Nicht gewusst" / "✓ Gewusst" – a real FSRS review (same as a quiz answer, counts
    for the daily goal). Summary lists the misses with "↻ Falsche nochmal" and "Weitere
    fällige Karten". Never-studied cards aren't "due"; cards marked "↻ Üben" are (due now).
    `src/engine/review.js` (+3 tests), `src/modes/review/ReviewSession.jsx`; FlipCard got
    `showMarks` (hides ✓ Gekonnt / ↻ Üben in the session).
  - Help texts for topics and language updated in all six languages.
- **App-wide search** (audit item 1): the search box now searches every card in every
  deck plus the text of all grammar topics, whatever topics are selected. Case, umlauts,
  ß and ae/oe/ue don't matter (*fruhstuck* → *frühstücken*); matches the word, its forms
  (*ging* → gehen), the meaning, note and example, best first. Results replace the mode
  content: 📖 Grammatik rows open the topic ("← Zurück" returns to the results), 🃏 card
  rows open the full card in place, "… öffnen →" jumps to that card in its chapter.
  Engine `src/engine/globalSearch.js` (+11 tests); view `src/modes/search/`.
  The old per-deck filter (`engine/search.js`) is gone. Search input is 16px so iPhones
  don't zoom in on focus. `ALL_CARDS` now carries example, note, level, source.
- Full audit of app, data and structure; findings under Pending ("Audit 2026-10-01").

### 2026-09-30
- *streiten* removed from Meine Wörter (learner's choice); it lives on as
  *streiten (sich)* in Firma & Produkte. Meine Wörter: 16 cards.
- **Grammar topic "Reflexive Verben"** (`reflexive-verben`, group Verben, after
  Modalverben): pronoun table (Akk./Dat.), how to remember, the learner's 12 verbs with
  their prepositions and cases, where *sich* goes (7 sentence types), with/without *sich*,
  two ⚠️ pitfalls. Rule: verbs whose sub has "hat sich …" link automatically; hand tags
  on *anmelden*, *sich Sorgen machen*, *entschuldigen*, *streiten* (Meine Wörter).
  16 words linked. Fixed *kümmern (sich)*: "hat gekümmert" → "hat sich gekümmert".
- **Chapter "Firma & Produkte"** 🏢 (`firma-produkte`, Menschen A2 · Einheit 11,
  Lernwortschatz page): 31 cards – In der Firma, Produkte, Glückwünsche, weitere
  wichtige Wörter. The page names no chapter title, so the label is by content.
  *viel Erfolg / viel Glück* are phrase cards next to the existing nouns *der Erfolg*,
  *das Glück*; *streiten (sich)* is in the chapter as the book lists it, and also stays in
  Meine Wörter. *jung, stark* link to Komparativ; *meiner Meinung nach* to Wortstellung
  and Dativ. A buildGrammarIndex test no longer depends on a topic having no words.
- **Perfekt on every verb card** (the learner asked whether Partizip II and Perfekt are
  on the cards). Before, the irregular deck showed the Partizip II without *hat/ist*, and
  70 chapter verbs showed no Perfekt at all.
  - Irregular deck: new field `hilfsverb`; cards now read *fuhr · ist gefahren*
    (7 with *ist*: fallen, fahren, wachsen, fliegen, bleiben, steigen, gehen).
  - 70 chapter verbs got their Perfekt in `sub` (e.g. *ist angekommen*, *hat eingekauft*,
    *hatte · hat gehabt*, *wusste · hat gewusst*), so they also link to the Perfekt topic.
  - Modal verbs show the Präteritum instead (*konnte*, *wollte*, *durfte*, *musste*;
    *möchten* → *wollte*). The Modalverben topic got a past-tense table, "how to
    remember" bullets and a *möchten* warning.
  - New tests: every verb links to Perfekt or Modalverben; irregular subs show hat/ist.
  - Fixed the *bieten* example (it used *anbieten*: "bietet … an").
- *streiten* added to Meine Wörter (*stritt · hat gestritten*, note: *sich streiten mit /
  über*, *der Streit*).

### 2026-09-29
- **Textbook page "Deshalb, sonst, dann, danach – Hauptsätze verbinden (Position 1)"**
  was already covered by the Konnektoren topic (key `konnektoren-adverbien`), so it was
  extended instead of duplicated: renamed "deshalb, sonst, dann, danach (Position 1)",
  the book's 1–2–3 table and sentences, the three meanings (Folge / sonst = wenn nicht
  … dann … / Zeit), plus sonst ≠ sondern, endlich vs zum Schluss, "und dann",
  "Wenn …, dann …", full stop or comma, vorher / nachher. Linked *zuletzt* and
  *endlich*; *deshalb* accepts *deswegen / darum*; new cards *vorher*, *nachher*.
- **Konnektoren section** (new group, 4 topics): overview of the three types (verb stays /
  goes to the end / comes right after), *und, aber, oder, denn, sondern* (ADUSO,
  sondern vs aber, two-part connectors), *Nebensätze: dass, weil, wenn, ob, als*
  (replaces "Nebensatz mit dass", key `nebensatz`; adds wenn/als/ob, indirect questions,
  "verb, verb"), *deshalb, trotzdem, dann, danach …* (storytelling order, danach vs
  nachdem, *also* false friend). B1 connectors (obwohl, damit, bevor, nachdem,
  während) are only mentioned.
  - 10 new cards in Meine Wörter: denn, wenn, als (time), ob, trotzdem, dann, danach,
    zuerst, zum Schluss, sonst. 21 connector cards linked in total; the comparison
    *als* (Kleidung) now links to Komparativ; *sondern* got a note (≠ aber).
- **Three fixes the learner reported:**
  - Cloze: word edges are Unicode-aware, so words starting or ending in Ä/Ö/Ü/ß/é
    reach Cloze (11 cards, e.g. *das Öl*, *groß*, *Österreich*). Phrases ending in
    . ! ? stay out on purpose (you'd have to type the whole sentence).
  - Mode tabs: a uniform grid, two rows of four (icon over label, counts as corner
    badges, Grammatik spans the last two cells) instead of uneven flex buttons.
  - Grammatik: opening a topic scrolls its title to the top; before, closing the topic
    above pushed the new one off-screen.
- **GitHub Pages on:** the learner switched Pages on (source: GitHub Actions); the app
  is live at https://anooppzz.github.io/deutschflashcards-personal/ and redeploys on
  every push to `main`.
- **Handoff system:** `CLAUDE.md` (overview, formats, rules), this log, `AGENTS.md`.
- **Live link instead of HTML files:** repo is public now; the workflow builds, tests
  and deploys to GitHub Pages (skipping the deploy with a notice if Pages is off), and
  still attaches the HTML as a download. Agents stop sending the HTML file.
- `b5f83eb` Im Restaurant: 13 phrase cards from the textbook's Kommunikation box
  (bestellen, reklamieren, bezahlen); chapter now 44 cards.
- `2ac6d4d` Grammar topic "Nebensatz mit dass"; *reiten* added to Meine Wörter.
  Pointed out in the learner's exercise: *dass **sie** Pommes haben* (lowercase *sie*).
- `69c23c0` Prepositions section (7 topics: overview, Akkusativ, Dativ,
  Wechselpräpositionen, Genitiv, time, places) and group headings for all topics.
  No preposition takes the Nominativ – explained in the overview.

### 2026-09-28
- `339e3cb` Grammar topic "Fragewörter: wer, wen, wem, was" (from the chapter
  "Wem schenkst du was?"); 24 cards linked.
- `05b7f82` Mode tab bar fits 320–360px phones (text scales below 390px).
- `0eed3cb` Grammar topics rewritten from paragraphs into summary / tables / bullets /
  warnings (the learner found paragraphs hard to scan).
- `33d7faa` Grammar ↔ card links both ways: "Deine Wörter" lists, Perfekt rule,
  hand tags (`grammar` field).
- `3e21b02` Grammar chips on cards, "Genus nach Endung" topic, Artikel-trainer tips,
  card `note` field.
- `7931d7b` *die Zeichnung* added to Meine Wörter.

### 2026-09-26
- `3c08e3a` Chapter "Meine Wörter" ⭐ (`persoenlich`) for the learner's own words.

### 2026-09-24
- `4724147` Pages deploy failed (repo was private) → replaced with build + download.
- `8f8ebec` Im Restaurant checked against a clear photo and corrected (Besteck -e,
  Hendl, zusammen/getrennt zahlen split, missing words added).
- `b7e0aa2` Chapter Im Restaurant (Menschen A2, Einheit 10).

### 2026-09-21
- `587ee5e` Project moved from `anooppzz/deutschflashcards` (bundle only) into this repo
  with its source history; README and first workflow.
- `411bf51`, `e3dc844` (learner's own commits): the app and Einheit 9 (Arbeitsleben).
