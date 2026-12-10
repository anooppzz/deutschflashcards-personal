import { useContext, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { FlipCard } from "../../components";
import Reveal from "../../components/Reveal";
import { ProgressCtx } from "../../context/ProgressCtx";
import { GrammarNavCtx } from "../../context/GrammarNavCtx";
import { ConjugationCtx } from "../../context/ConjugationCtx";
import { VERB_FORMS } from "../../data";
import { isKnownStability } from "../../engine";
import { splitPrefix, auxOf, familyLevels } from "./families";

// 🌳 Verbfamilien (data/families/verb-families.json), a full-screen layer
// like 📋 Wortlisten. Without openKey: every family; with one: the base
// verb and its prefix verbs in one table - the prefix coloured (orange =
// separable, green = inseparable), 🟢 meaning you can guess / 🔴 learn it as
// a new word, ⚠ when the Perfekt helper differs from the base verb's, the
// B1 verbs folded - a tap opens the verb's card (the same card as in its
// chapter). Below: 🎯 three quick questions and the 📖 rule. ← and the
// phone's back gesture (App.jsx backAction) step back.

const SEP = "#e0833b";
const INSEP = "#7ec87e";

function VerbName({ front, base, sep }) {
  const { prefix, rest, sich } = splitPrefix(front, base);
  return (
    <span style={{ fontSize: 16, fontWeight: 700 }}>
      {prefix && <span style={{ color: sep ? SEP : INSEP }}>{prefix}</span>}
      {prefix && sep && <span style={{ color: SEP }}>·</span>}
      {rest}
      {sich && <span style={{ fontWeight: 400, color: "#9ab0c2" }}> (sich)</span>}
    </span>
  );
}
VerbName.propTypes = { front: PropTypes.string.isRequired, base: PropTypes.string.isRequired, sep: PropTypes.bool };

function Quiz({ items }) {
  const [picked, setPicked] = useState({});
  const right = items.filter((it, i) => picked[i] === it.answer).length;
  const done = Object.keys(picked).length === items.length;
  return (
    <div style={{ marginTop: 22 }}>
      <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 0.4, color: "#8fb8d8", marginBottom: 6 }}>
        🎯 TESTE DICH{done ? ` · ${right}/${items.length} richtig` : ""}
      </div>
      {items.map((it, i) => {
        const pick = picked[i];
        const parts = it.q.split("___");
        return (
          <div key={it.q} style={{ padding: "10px 0", borderTop: "1px solid #1f2a33" }}>
            <div style={{ fontSize: 15, color: "#f2f5f8", lineHeight: 1.45 }}>
              {parts[0]}
              <b style={{ color: pick ? (pick === it.answer ? "#7ec87e" : "#e06c5f") : "#e8c39e" }}>{pick ? it.answer : "___"}</b>
              {parts[1]}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
              {it.options.map((o) => {
                const isAnswer = o === it.answer;
                const chosen = pick === o;
                const color = !pick ? "#f2f5f8" : isAnswer ? "#7ec87e" : chosen ? "#e06c5f" : "#5a6b78";
                return (
                  <button
                    key={o}
                    type="button"
                    disabled={!!pick}
                    onClick={() => setPicked((p) => ({ ...p, [i]: o }))}
                    style={{ minHeight: 40, padding: "0 14px", borderRadius: 10, border: `1px solid ${pick && (isAnswer || chosen) ? color : "#2c3a47"}`, background: "#1a232b", color, fontSize: 14, fontWeight: 600, cursor: pick ? "default" : "pointer" }}
                  >{pick && isAnswer ? "✓ " : pick && chosen ? "✗ " : ""}{o}</button>
                );
              })}
            </div>
            {pick && <div style={{ marginTop: 6, fontSize: 12, color: "#7d8d9c" }}>{it.en}</div>}
          </div>
        );
      })}
      {done && (
        <button
          type="button"
          onClick={() => setPicked({})}
          style={{ marginTop: 6, minHeight: 40, padding: "0 14px", borderRadius: 10, border: "1px solid #2c3a47", background: "none", color: "#8fb8d8", fontSize: 13, fontWeight: 700, cursor: "pointer" }}
        >↺ Nochmal</button>
      )}
    </div>
  );
}
Quiz.propTypes = { items: PropTypes.array.isRequired };

function FamilyView({ families, openKey, onOpen, onStudy, onClose, onRule, cardById, deckMeta, lang }) {
  const { progress } = useContext(ProgressCtx);
  const { openConjugation } = useContext(ConjugationCtx);
  const { returnCard } = useContext(GrammarNavCtx);
  const fam = families.find((f) => f.key === openKey);
  const ids = (f) => [f.base[0], ...f.rows.map((r) => r.cards[0])];
  // the row whose card is open (back from its 📖 grammar topic: that row again)
  const [shown, setShown] = useState(() => (fam && ids(fam).includes(returnCard) ? returnCard : null));
  const [b1Open, setB1Open] = useState(() => !!(fam && fam.rows.some((r) => r.cards[0] === returnCard && cardById.get(returnCard)?.level === "B1")));
  const scrollRef = useRef(null);
  const firstKey = useRef(true);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);
  useEffect(() => {
    if (firstKey.current) { firstKey.current = false; return; }
    setShown(null);
    setB1Open(false);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [openKey]);

  const known = (id) => isKnownStability(progress[id]?.stability || 0);
  const baseCard = fam && cardById.get(fam.base[0]);
  const baseAux = fam && auxOf(VERB_FORMS.get(fam.base[0]));

  const header = (
    <div style={{ position: "sticky", top: 0, zIndex: 2, background: "#0e1419", borderBottom: "1px solid #1f2a33", padding: "calc(10px + env(safe-area-inset-top, 0px)) 12px 10px" }}>
      <div style={{ maxWidth: 480, margin: "0 auto", display: "flex", alignItems: "center", gap: 8 }}>
        <button
          type="button"
          onClick={fam ? () => onOpen(null) : onClose}
          aria-label={fam ? "Zurück zu den Verbfamilien" : "Verbfamilien schließen"}
          style={{ flexShrink: 0, width: 44, height: 44, borderRadius: 12, border: "1px solid #2c3a47", background: "#1a232b", color: "#f2f5f8", fontSize: 18, cursor: "pointer" }}
        >←</button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: "#f2f5f8", lineHeight: 1.25 }}>{fam ? `🌳 ${fam.verb}` : "🌳 Verbfamilien"}</div>
          <div style={{ fontSize: 12, color: "#7d8d9c", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {fam ? `${baseCard ? baseCard.english : ""} · ${fam.rows.length} Präfixverben` : "Ein Verb, viele Präfixe"}
          </div>
        </div>
        {fam && (
          <button
            type="button"
            onClick={() => onStudy(fam.key)}
            style={{ flexShrink: 0, minHeight: 44, padding: "0 14px", borderRadius: 12, border: "none", background: "#e0833b", color: "#0e1419", fontSize: 13, fontWeight: 800, cursor: "pointer" }}
          >🃏 Lernen</button>
        )}
      </div>
    </div>
  );

  const ruleLink = (label, section) => (
    <button
      type="button"
      onClick={() => onRule(section)}
      style={{ display: "block", width: "100%", minHeight: 44, margin: "0 0 14px", padding: "8px 14px", borderRadius: 12, border: "1px solid #3a5670", background: "#16202a", color: "#8fb8d8", fontSize: 13, fontWeight: 700, textAlign: "left", cursor: "pointer" }}
    >{label}</button>
  );

  const overview = (
    <>
      <p style={{ fontSize: 13, color: "#9ab0c2", lineHeight: 1.5, margin: "4px 0 10px" }}>
        One base verb, many prefixes. A family shows them in one table: <span style={{ color: SEP }}>orange</span> = separable (auf·machen), <span style={{ color: INSEP }}>green</span> = inseparable (bekommen); 🟢 you can guess the meaning, 🔴 learn it as a new word.
      </p>
      {ruleLink("📖 Was bedeuten die Präfixe? auf = up/open, zu = closed … →", "trennbare-praefixe")}
      {families.map((f) => {
        const all = ids(f);
        const done = all.filter(known).length;
        const levels = familyLevels(f, cardById);
        return (
          <button
            key={f.key}
            type="button"
            onClick={() => onOpen(f.key)}
            style={{
              display: "flex", width: "100%", alignItems: "center", gap: 12, marginBottom: 8, minHeight: 60, padding: "8px 14px",
              borderRadius: 12, border: "1px solid #2c3a47", background: "#1a232b", color: "#f2f5f8", cursor: "pointer", textAlign: "left", font: "inherit",
            }}
          >
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: "block", fontSize: 15, fontWeight: 700 }}>
                {f.verb} <span style={{ fontSize: 13, fontWeight: 400, color: "#9ab0c2" }}>{cardById.get(f.base[0])?.english}</span>
              </span>
              <span style={{ display: "block", fontSize: 12, color: "#7d8d9c", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {f.rows.filter((r) => cardById.get(r.cards[0])?.level !== "B1").map((r) => cardById.get(r.cards[0])?.front.replace(/ \(sich\)/, "")).join(" · ")}
              </span>
              <span style={{ display: "block", fontSize: 11, color: "#5a6b78" }}>{levels} · ✓ {done}/{all.length} gekonnt</span>
            </span>
            <span aria-hidden="true" style={{ color: "#7d8d9c", fontSize: 18 }}>›</span>
          </button>
        );
      })}
    </>
  );

  const cardFor = (id, label) => {
    const card = cardById.get(id);
    if (!card) return null;
    return (
      <Reveal style={{ margin: "4px 0 14px" }}>
        {openConjugation && VERB_FORMS.has(id) && (
          <button
            type="button"
            onClick={() => openConjugation(id)}
            style={{ display: "block", margin: "0 0 8px", padding: "6px 12px", borderRadius: 8, border: "1px solid #6b5a44", background: "transparent", color: "#e8c39e", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
          >📊 Alle Formen von {label}</button>
        )}
        <FlipCard
          front={card.front}
          sub={card.sub}
          english={card.english}
          example={card.example}
          exampleEn={card.exampleEn}
          type={card.type}
          gender={card.gender}
          deck={card.deck}
          cardId={id}
          lang={lang}
          level={card.level}
          source={card.source}
          sources={card.sources}
          note={card.note}
        />
      </Reveal>
    );
  };

  const tag = (text, color, title) => (
    <span title={title} style={{ fontSize: 11, fontWeight: 700, color, border: `1px solid ${color}`, borderRadius: 6, padding: "0 5px", lineHeight: "16px", whiteSpace: "nowrap" }}>{text}</span>
  );

  const rowView = (r, i) => {
    const id = r.cards[0];
    const card = cardById.get(id);
    if (!card) return null;
    const open = shown === id;
    const aux = auxOf(VERB_FORMS.get(id));
    const meta = deckMeta[card.deck];
    return (
      <div key={`${id}-${i}`} style={{ borderTop: "1px solid #1f2a33" }}>
        <button
          type="button"
          onClick={() => setShown(open ? null : id)}
          aria-expanded={open}
          style={{ display: "block", width: "100%", padding: "9px 4px", background: "none", border: "none", color: "#f2f5f8", cursor: "pointer", textAlign: "left", font: "inherit" }}
        >
          <span style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
            <span aria-hidden="true" title={r.guess ? "Bedeutung kann man raten" : "neu lernen"} style={{ fontSize: 12 }}>{r.guess ? "🟢" : "🔴"}</span>
            <VerbName front={card.front} base={fam.verb} sep={r.sep} />
            {known(id) && <span aria-label="gekonnt" style={{ fontSize: 12, color: "#7ec87e" }}>✓</span>}
            <span style={{ fontSize: 13, color: "#9ab0c2" }}>{card.english}</span>
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", marginTop: 4, paddingLeft: 22 }}>
            {tag(r.sep ? "trennbar" : "untrennbar", r.sep ? SEP : INSEP)}
            {aux && baseAux && aux !== baseAux && tag(`⚠ ${aux}`, "#e06c5f", `Perfekt mit ${aux} (${fam.verb}: ${baseAux})`)}
            {r.tip && <span style={{ fontSize: 12, color: "#e8c39e" }}>{r.tip}</span>}
            {meta && card.deck !== "verbfamilien" && <span style={{ marginLeft: "auto", fontSize: 11, color: "#5a6b78", whiteSpace: "nowrap" }}>{meta.icon} {meta.label}</span>}
          </span>
        </button>
        {open && cardFor(id, card.front.replace(/·/g, "").replace(/ \(sich\)/, ""))}
      </div>
    );
  };

  const famPage = fam && (() => {
    const main = fam.rows.filter((r) => cardById.get(r.cards[0])?.level !== "B1");
    const b1 = fam.rows.filter((r) => cardById.get(r.cards[0])?.level === "B1");
    const baseOpen = shown === fam.base[0];
    return (
      <>
        {fam.note && <p style={{ fontSize: 13, color: "#e8c39e", lineHeight: 1.5, margin: "4px 0 10px" }}>💡 {fam.note}</p>}
        <div style={{ borderRadius: 12, background: "#16202a", padding: "0 10px", marginBottom: 12 }}>
          <button
            type="button"
            onClick={() => setShown(baseOpen ? null : fam.base[0])}
            aria-expanded={baseOpen}
            style={{ display: "block", width: "100%", padding: "10px 0", background: "none", border: "none", color: "#f2f5f8", cursor: "pointer", textAlign: "left", font: "inherit" }}
          >
            <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 0.4, color: "#7d8d9c" }}>GRUNDVERB</span>
            <span style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
              <span style={{ fontSize: 18, fontWeight: 800 }}>{fam.verb}</span>
              {known(fam.base[0]) && <span aria-label="gekonnt" style={{ fontSize: 12, color: "#7ec87e" }}>✓</span>}
              <span style={{ fontSize: 13, color: "#9ab0c2" }}>{baseCard && baseCard.english}</span>
              {VERB_FORMS.get(fam.base[0])?.perf && <span style={{ fontSize: 13, color: "#e8c39e" }}>· {VERB_FORMS.get(fam.base[0]).perf}</span>}
            </span>
          </button>
          {baseOpen && cardFor(fam.base[0], fam.verb)}
        </div>
        <div style={{ fontSize: 11, color: "#7d8d9c", margin: "0 0 4px" }}>
          🟢 raten · 🔴 neu lernen · ⚠ anderes Hilfsverb · tap a verb for its card
        </div>
        {main.map(rowView)}
        {b1.length > 0 && (
          <div style={{ borderTop: "1px solid #1f2a33" }}>
            <button
              type="button"
              onClick={() => setB1Open((o) => !o)}
              aria-expanded={b1Open}
              style={{ display: "flex", width: "100%", alignItems: "center", gap: 8, minHeight: 44, padding: "6px 4px", background: "none", border: "none", color: "#a98bd8", fontSize: 13, fontWeight: 700, cursor: "pointer", textAlign: "left" }}
            >
              <span aria-hidden="true">{b1Open ? "▾" : "▸"}</span>
              B1 · {b1.length} {b1.length === 1 ? "weiteres Verb" : "weitere Verben"} für später
            </button>
            {b1Open && b1.map(rowView)}
          </div>
        )}
        {fam.quiz && fam.quiz.length > 0 && <Quiz key={fam.key} items={fam.quiz} />}
        <div style={{ marginTop: 20 }}>
          {ruleLink("📖 Regel: Was bedeuten die Präfixe? →", "trennbare-praefixe")}
        </div>
      </>
    );
  })();

  return (
    <div
      ref={scrollRef}
      data-scroll-layer
      role="dialog"
      aria-modal="true"
      aria-label="Verbfamilien"
      style={{ position: "fixed", inset: 0, zIndex: 100, background: "#0e1419", overflowY: "auto", overscrollBehavior: "contain", fontFamily: "system-ui, sans-serif" }}
    >
      {header}
      <div style={{ maxWidth: 480, margin: "0 auto", padding: "10px 16px 40px" }}>
        {fam ? famPage : overview}
      </div>
    </div>
  );
}

FamilyView.propTypes = {
  families: PropTypes.arrayOf(PropTypes.shape({
    key: PropTypes.string.isRequired,
    verb: PropTypes.string.isRequired,
    base: PropTypes.arrayOf(PropTypes.string).isRequired,
    note: PropTypes.string,
    rows: PropTypes.array.isRequired,
    quiz: PropTypes.array,
  })).isRequired,
  openKey: PropTypes.string,
  onOpen: PropTypes.func.isRequired,
  onStudy: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  onRule: PropTypes.func.isRequired,
  cardById: PropTypes.instanceOf(Map).isRequired,
  deckMeta: PropTypes.object.isRequired,
  lang: PropTypes.string,
};

export default FamilyView;
