import PropTypes from "prop-types";

// 🔍 The search before anything is typed (engine/searchHistory.js):
// 🕘 the last searches - tap one to search it again, × to forget it - and
// 💡 suggestions: words from the 📕 Fehlerheft, grammar topics that are due
// again (they open straight away), or starting points for a new learner.

const sectionTitle = { display: "flex", alignItems: "center", justifyContent: "space-between", margin: "14px 0 8px", fontSize: 11, fontWeight: 700, letterSpacing: 0.5, color: "#7d8d9c", textTransform: "uppercase" };
const chip = {
  display: "inline-flex", alignItems: "center", gap: 6, maxWidth: "100%", boxSizing: "border-box", minHeight: 40, padding: "6px 12px",
  borderRadius: 20, border: "1px solid #2c3a47", background: "#1a232b", color: "#f2f5f8", fontSize: 14, cursor: "pointer", font: "inherit",
};
const ellipsis = { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" };

function SearchStart({ history, suggestions, onSearch, onRemove, onClear, onOpenTopic }) {
  const { words, topics, starters } = suggestions;
  return (
    <div>
      {history.length > 0 && (
        <section aria-label="Zuletzt gesucht">
          <div style={sectionTitle}>
            <span>🕘 Zuletzt gesucht</span>
            <button type="button" onClick={onClear} style={{ minHeight: 32, padding: "0 4px", background: "none", border: "none", color: "#8fb8d8", fontSize: 12, fontWeight: 600, textTransform: "none", letterSpacing: 0, cursor: "pointer" }}>Alle löschen</button>
          </div>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {history.map((h) => (
              <li key={h} style={{ display: "flex", alignItems: "center", borderBottom: "1px solid #1f2a33" }}>
                <button type="button" onClick={() => onSearch(h)} style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 10, minHeight: 46, padding: "0 4px", background: "none", border: "none", color: "#f2f5f8", fontSize: 15, textAlign: "left", cursor: "pointer" }}>
                  <span aria-hidden="true" style={{ color: "#7d8d9c", fontSize: 13 }}>🕘</span>
                  <span style={ellipsis}>{h}</span>
                </button>
                <button type="button" onClick={() => onRemove(h)} aria-label={`„${h}“ aus dem Verlauf löschen`} style={{ flexShrink: 0, width: 44, height: 44, background: "none", border: "none", color: "#7d8d9c", fontSize: 18, cursor: "pointer" }}>×</button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(words.length > 0 || topics.length > 0 || starters.length > 0) && (
        <section aria-label="Vorschläge">
          <div style={{ ...sectionTitle, marginTop: history.length ? 22 : 6 }}><span>💡 Vorschläge</span></div>
          {words.length > 0 && (
            <>
              <div style={{ fontSize: 12, color: "#9ab0c2", margin: "0 0 6px" }}>📕 Aus deinem Fehlerheft</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
                {words.map(({ term, card }) => (
                  <button key={term} type="button" onClick={() => onSearch(term)} style={chip}>
                    <span style={ellipsis}>{card.front}</span>
                    {card.english && <span style={{ ...ellipsis, color: "#7d8d9c", fontSize: 12 }}>{card.english}</span>}
                  </button>
                ))}
              </div>
            </>
          )}
          {topics.length > 0 && (
            <>
              <div style={{ fontSize: 12, color: "#9ab0c2", margin: "0 0 6px" }}>📅 Grammatik wiederholen</div>
              {topics.map(({ key, title }) => (
                <button key={key} type="button" onClick={() => onOpenTopic(key)} style={{ ...chip, display: "flex", width: "100%", borderRadius: 12, marginBottom: 6, justifyContent: "space-between", textAlign: "left" }}>
                  <span style={ellipsis}>📖 {title}</span>
                  <span aria-hidden="true" style={{ color: "#8fb8d8" }}>→</span>
                </button>
              ))}
            </>
          )}
          {starters.length > 0 && (
            <>
              <div style={{ fontSize: 12, color: "#9ab0c2", margin: "0 0 6px" }}>Zum Beispiel:</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {starters.map((s) => (
                  <button key={s} type="button" onClick={() => onSearch(s)} style={chip}>🔍 {s}</button>
                ))}
              </div>
            </>
          )}
        </section>
      )}

      <div role="status" style={{ textAlign: "center", padding: "24px 20px 0", color: "#7d8d9c", fontSize: 13, lineHeight: 1.6 }}>
        Ein Wort eingeben – Deutsch oder Englisch.<br />Gesucht wird in allen Kapiteln und der Grammatik.
      </div>
    </div>
  );
}

SearchStart.propTypes = {
  history: PropTypes.arrayOf(PropTypes.string).isRequired,
  suggestions: PropTypes.shape({
    words: PropTypes.arrayOf(PropTypes.shape({ term: PropTypes.string.isRequired, card: PropTypes.object.isRequired })).isRequired,
    topics: PropTypes.arrayOf(PropTypes.shape({ key: PropTypes.string.isRequired, title: PropTypes.string.isRequired })).isRequired,
    starters: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  onSearch: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
  onOpenTopic: PropTypes.func.isRequired,
};

export default SearchStart;
