// Helpers for 🌳 Verbfamilien (FamilyView.jsx, families.test.js).

// "auf·machen" / "anmachen" / "vor·stellen (sich)" / "an·erkennen" against the base verb:
// { prefix: "auf", rest: "machen", sich: false } - no prefix for the base itself
export const splitPrefix = (front, base) => {
  const sich = /\(sich\)/.test(front);
  const plain = front.replace(/\s*\(sich\)/, "").trim();
  // a dot marks the split itself: an·erkennen → an + erkennen
  if (plain.includes("·") && plain.replace(/·/g, "").endsWith(base)) {
    const [prefix, rest] = plain.split("·");
    return { prefix, rest, sich };
  }
  const bare = plain.replace(/·/g, "");
  if (bare !== base && bare.endsWith(base)) return { prefix: bare.slice(0, -base.length), rest: base, sich };
  return { prefix: "", rest: bare, sich };
};

// the Perfekt helper from a verb's forms ("hat gemacht" → "hat", "ist/hat …" → "ist/hat")
export const auxOf = (forms) => (forms && forms.perf ? forms.perf.split(" ")[0] : null);

// inseparable prefixes: a verb with one of these never splits
export const INSEPARABLE = ["be", "emp", "ent", "er", "ge", "miss", "ver", "zer"];

// "5 Verben + 2 B1" for the family list
export const familyLevels = (fam, cardById) => {
  const b1 = fam.rows.filter((r) => cardById.get(r.cards[0])?.level === "B1").length;
  const rest = fam.rows.length - b1;
  return `${rest} ${rest === 1 ? "Verb" : "Verben"}${b1 ? ` + ${b1} B1` : ""}`;
};
