// 🎵 Satzmelodie: a German sentence with ↘ ↗ → after its punctuation, when the
// learner has switched it on (engine/melody.js). Off: just the text.
import PropTypes from "prop-types";
import { melodyParts, useMelodyOn, setMelodyOn } from "../engine/melody";

const arrowStyle = { color: "#8fb8d8", fontWeight: 700, fontStyle: "normal", margin: "0 0.15em", userSelect: "none" };

// `start` + `marks`: a piece of a longer text (📰 Lesen), marks of the whole text
export function MelodyText({ text, start, marks }) {
  const on = useMelodyOn();
  if (!on || !text) return text;
  return melodyParts(text, start, marks).map((p, i) => (p.arrow
    ? <span key={i} aria-hidden="true" style={arrowStyle}>{p.arrow}</span>
    : <span key={i}>{p.text}</span>));
}

// the quick switch next to 🔊 (📰 Lesen, 🧱 Sätze); the same setting as ☰ Mehr
export function MelodyToggle({ style }) {
  const on = useMelodyOn();
  return (
    <button type="button" aria-pressed={on} onClick={() => setMelodyOn(!on)} style={style(on)}>
      🎵 Melodie {on ? "an" : "aus"}
    </button>
  );
}

MelodyText.propTypes = { text: PropTypes.string, start: PropTypes.number, marks: PropTypes.arrayOf(PropTypes.object) };
MelodyToggle.propTypes = { style: PropTypes.func.isRequired };
