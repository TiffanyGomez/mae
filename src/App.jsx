import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Activity from "./Activities.jsx";
import { ACTIVITIES } from "./activityData.js";
import {
  formatCountdown,
  getNextUnlock,
  getPreviewDay,
  getUnlockedDay,
  longDate,
  shortDate,
} from "./dates.js";

const STORAGE_KEY = "noel2026:boites-ouvertes";

function loadOpened() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) {
      return new Set(
        saved.filter((day) => Number.isInteger(day) && day >= 1 && day <= 24),
      );
    }
  } catch {
    // stockage indisponible (navigation privée…) : on repart de zéro
  }
  return new Set();
}

function saveOpened(days) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...days]));
  } catch {
    // pas grave, ça marchera juste jusqu’au prochain rechargement
  }
}

function useNow() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const refresh = () => setNow(new Date());
    const timer = window.setInterval(refresh, 20000);
    // Un téléphone en veille fige les timers : on rafraîchit au réveil.
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  return now;
}

function App() {
  const now = useNow();
  const unlocked = getUnlockedDay(now);
  const previewDay = getPreviewDay();

  const [openedDays, setOpenedDays] = useState(loadOpened);
  const [activeDay, setActiveDay] = useState(null);
  const [notice, setNotice] = useState(null);
  const [shakingDay, setShakingDay] = useState(null);
  const scrollBeforeOpen = useRef(0);

  // Le bouton « retour » du téléphone ramène au calendrier au lieu de quitter le site.
  useEffect(() => {
    const onPop = () => setActiveDay(null);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useLayoutEffect(() => {
    window.scrollTo(0, activeDay === null ? scrollBeforeOpen.current : 0);
  }, [activeDay]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(null), 2800);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (shakingDay === null) return undefined;
    const timer = window.setTimeout(() => setShakingDay(null), 520);
    return () => window.clearTimeout(timer);
  }, [shakingDay]);

  function openDay(day) {
    if (day > unlocked) {
      setShakingDay(day);
      setNotice({
        id: Date.now(),
        text:
          day === unlocked + 1
            ? `Pas encore ! Cette boîte s’ouvre le ${longDate(day)}, à minuit.`
            : `Patience… celle-ci s’ouvre le ${longDate(day)}.`,
      });
      return;
    }

    const next = new Set(openedDays).add(day);
    setOpenedDays(next);
    // En mode aperçu (développement), on ne touche pas à la vraie sauvegarde.
    if (previewDay === null) saveOpened(next);

    scrollBeforeOpen.current = window.scrollY;
    window.history.pushState({ day }, "");
    setActiveDay(day);
  }

  function goBack() {
    if (window.history.state?.day) window.history.back();
    else setActiveDay(null);
  }

  if (activeDay !== null && activeDay <= unlocked) {
    const activity = ACTIVITIES[activeDay - 1];

    return (
      <main className={`game-page game-page--${activity.type.toLowerCase()}`}>
        <button className="game-back" type="button" onClick={goBack}>
          ← Retour aux boîtes
        </button>
        <Activity day={activeDay} />
      </main>
    );
  }

  const openedCount = [...openedDays].filter((day) => day <= unlocked).length;
  const nextUnlock = getNextUnlock(now);

  let status = null;
  if (previewDay !== null) {
    status = null;
  } else if (unlocked === 0) {
    status = "La première boîte s’ouvre le 1er décembre, à minuit.";
  } else if (nextUnlock) {
    status = `La prochaine boîte dans ${formatCountdown(nextUnlock - now)}`;
  }

  return (
    <main className="page">
      <header className="intro" id="accueil">
        <div aria-hidden="true" className="lights" />
        <h1>
          Pour <em>Maé</em>
        </h1>
        <p className="description">
          J’ai mis un petit truc dans chaque boîte. Tu peux en ouvrir une par
          jour, à partir de minuit.
        </p>
        <p className="counter" role="status" aria-live="polite">
          {openedCount === 24
            ? "T’as tout ouvert. Je t’aime fort."
            : `${openedCount} / 24 boîtes ouvertes`}
        </p>
        {openedCount < 24 && status && <p className="countdown">{status}</p>}
        {previewDay !== null && (
          <p className="preview-flag">Aperçu : on est le {previewDay} décembre</p>
        )}
      </header>

      <section className="calendar" aria-label="Les 24 cadeaux pour Maé">
        {ACTIVITIES.map((activity, index) => {
          const day = index + 1;
          const isLocked = day > unlocked;
          const isOpen = !isLocked && openedDays.has(day);
          const isToday = day === unlocked && !isOpen;

          const classes = [
            "gift-card",
            `gift-card--${activity.type.toLowerCase()}`,
            isOpen && "is-open",
            isLocked && "is-locked",
            isToday && "is-today",
            shakingDay === day && "is-shaking",
          ]
            .filter(Boolean)
            .join(" ");

          let label = `Boîte ${day}`;
          if (isLocked) label += `, fermée jusqu’au ${longDate(day)}`;
          else if (isOpen) label += `, ouverte : ${activity.title}`;
          else label += ", à ouvrir";

          return (
            <button
              aria-disabled={isLocked}
              aria-label={label}
              className={classes}
              key={day}
              onClick={() => openDay(day)}
              type="button"
            >
              <span className="day-number">{day}</span>
              <span className="gift-box" aria-hidden="true">
                <span className="gift-lid">
                  <span className="gift-bow" />
                </span>
                <span className="gift-body">
                  <span className="gift-ribbon" />
                </span>
              </span>
              {isLocked && (
                <span aria-hidden="true" className="gift-lock">
                  <svg viewBox="0 0 24 24">
                    <rect height="10" rx="2" width="14" x="5" y="11" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
              )}
              {isOpen && <span className="surprise">{activity.title}</span>}
              <span className="open-hint" aria-hidden="true">
                {isLocked
                  ? shortDate(day)
                  : isOpen
                    ? "revoir"
                    : isToday
                      ? "aujourd’hui"
                      : "ouvrir"}
              </span>
            </button>
          );
        })}
      </section>

      <footer className="footer">
        <span>Je t’aime fort</span>
        <span aria-hidden="true">♥</span>
      </footer>

      <div
        aria-live="polite"
        className={`toast${notice ? " is-visible" : ""}`}
        role="status"
      >
        {notice?.text}
      </div>
    </main>
  );
}

export default App;
