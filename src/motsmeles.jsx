import { useState, useRef, useEffect } from "react";
import "./motsmeles.css";

// dir: "H" = horizontal, "V" = vertical. (r,c) = première lettre de la réponse.
// La case définition est placée juste avant (à gauche pour H, au-dessus pour V).
const ENTRIES = [
  { clue: "Le nom du démon qui nous réveille toutes les nuits",                          answer: "BADABADA",  r: 1,  c: 1,  dir: "H" },
  { clue: "Sport qui se joue avec un volant en plastique ou en plume d’aile gauche d’oie",    answer: "BADMINTON", r: 1,  c: 1,  dir: "V" },
  { clue: "Notre premier grand voyage ensemble",                  answer: "BERLIN",    r: 1,  c: 5,  dir: "V" },
  { clue: "Presque 7 ans qu’il ne fait que grandir entre nous",          answer: "AMOUR",     r: 1,  c: 8,  dir: "V" },
  { clue: "Le seul nom de famille de nous trois qui n’est pas banni",        answer: "COMBES",    r: 3,  c: 7,  dir: "H" },
  { clue: "La fête du 25 décembre",                 answer: "NOEL",      r: 9,  c: 1,  dir: "H" },
  { clue: "Notre 2ᵉ voyage, là où tu n’as jamais pu goûter le fameux café",               answer: "VIENNE",    r: 8,  c: 6,  dir: "H" },
  { clue: "La signification latine de ton prénom",           answer: "PERLE",     r: 7,  c: 8,  dir: "V" },
  { clue: "Le projet d’une vie",        answer: "CAFE",     r: 5,  c: 11, dir: "V" },
  { clue: "On en teste quasiment un à chaque sortie",              answer: "RESTOS",    r: 11, c: 7,  dir: "H" },
];

const ROWS = 12, COLS = 13;
const key = (r, c) => `${r},${c}`;
const clean = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z]/g, "");

// Pré-calcul de la grille
const { letters, cellDirs, clueCells, entries } = (() => {
  const letters = {}, cellDirs = {}, clueCells = {};
  const entries = ENTRIES.map((e, i) => ({ ...e, n: i + 1 }));
  entries.forEach((e) => {
    const dr = e.dir === "V" ? 1 : 0, dc = e.dir === "H" ? 1 : 0;
    for (let i = 0; i < e.answer.length; i++) {
      const k = key(e.r + dr * i, e.c + dc * i);
      letters[k] = e.answer[i];
      (cellDirs[k] = cellDirs[k] || new Set()).add(e.dir);
    }
    clueCells[key(e.r - dr, e.c - dc)] = e;
  });
  return { letters, cellDirs, clueCells, entries };
})();

export default function MotsFleches({ onWin }) {
  const [vals, setVals] = useState({});
  const [dir, setDir] = useState("H");
  const refs = useRef({});

  const step = (r, c, d, sign) =>
    refs.current[key(r + (d === "V" ? sign : 0), c + (d === "H" ? sign : 0))]?.focus();

  const onChange = (e, r, c) => {
    const v = clean(e.target.value).slice(-1);
    setVals((p) => ({ ...p, [key(r, c)]: v }));
    if (v) step(r, c, dir, 1);
  };

  const onKeyDown = (e, r, c) => {
    if (e.key === "Backspace" && !vals[key(r, c)]) step(r, c, dir, -1);
  };

  const onFocus = (e, r, c) => {
    e.target.select();
    const ds = cellDirs[key(r, c)];
    if (!ds.has(dir)) setDir([...ds][0]);
  };

  // Mots corrects
  const solved = entries.filter((e) => {
    const dr = e.dir === "V" ? 1 : 0, dc = e.dir === "H" ? 1 : 0;
    return [...e.answer].every((ch, i) => vals[key(e.r + dr * i, e.c + dc * i)] === ch);
  });
  const solvedCells = new Set();
  solved.forEach((e) => {
    const dr = e.dir === "V" ? 1 : 0, dc = e.dir === "H" ? 1 : 0;
    for (let i = 0; i < e.answer.length; i++) solvedCells.add(key(e.r + dr * i, e.c + dc * i));
  });
  const won = solved.length === entries.length;
  useEffect(() => { if (won) onWin?.(); }, [won]);

  const cells = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const k = key(r, c);
      if (letters[k]) {
        cells.push(
          <input
            key={k}
            ref={(el) => (refs.current[k] = el)}
            className={`mf-cell ${solvedCells.has(k) ? "ok" : ""}`}
            value={vals[k] || ""}
            maxLength={2}
            autoCapitalize="characters"
            autoComplete="off"
            onChange={(e) => onChange(e, r, c)}
            onKeyDown={(e) => onKeyDown(e, r, c)}
            onFocus={(e) => onFocus(e, r, c)}
          />
        );
      } else if (clueCells[k]) {
        const e = clueCells[k];
        cells.push(
          <div key={k} className="mf-clue">
            {e.n}{e.dir === "H" ? "➜" : "⬇"}
          </div>
        );
      } else {
        cells.push(<div key={k} className="mf-blank" />);
      }
    }
  }

  const list = (d) =>
    entries.filter((e) => e.dir === d).map((e) => (
      <li key={e.n} className={solved.includes(e) ? "done" : ""}>
        <b>{e.n}.</b> {e.clue} <span>({e.answer.length})</span>
      </li>
    ));

  return (
    <div className="mf">
      <h2>Mots fléchés</h2>
      <div className="mf-grid">
        {cells}
      </div>

      <div className="mf-lists">
        <div><h3>➜ Horizontalement</h3><ul>{list("H")}</ul></div>
        <div><h3>⬇ Verticalement</h3><ul>{list("V")}</ul></div>
      </div>

      <p className="mf-count">{solved.length} / {entries.length} mots trouvés</p>
      {won && <div className="mf-win">Bravo, tout est trouvé !</div>}
    </div>
  );
}