// Calendrier de l’Avent : la boîte N s’ouvre le N décembre 2026, à minuit
// (heure de l’appareil de Maé).
export const CALENDAR_YEAR = 2026;
const DECEMBER = 11; // les mois JS commencent à 0

// En développement uniquement (npm run dev) : http://localhost:5173/?jour=12
// simule le 12 décembre. Ça n’existe pas dans la version publiée.
// Doit rester à `false` pour la vraie version. `true` = tout ouvert (pour tester).
const UNLOCK_ALL_FOR_TESTING = false;

export function getPreviewDay() {
  if (UNLOCK_ALL_FOR_TESTING) return 24;
  if (!import.meta.env.DEV) return null;
  const value = new URLSearchParams(window.location.search).get("jour");
  if (value === null) return null;
  const day = Number(value);
  return Number.isInteger(day) && day >= 0 && day <= 24 ? day : null;
}

// Dernière boîte ouvrable à l’instant `now` (0 = aucune, 24 = toutes).
export function getUnlockedDay(now = new Date()) {
  const preview = getPreviewDay();
  if (preview !== null) return preview;

  const year = now.getFullYear();
  const month = now.getMonth();

  if (year > CALENDAR_YEAR) return 24;
  if (year < CALENDAR_YEAR || month < DECEMBER) return 0;
  return Math.min(now.getDate(), 24);
}

// Prochain minuit qui ouvre une boîte, ou null s’il n’y en a plus.
export function getNextUnlock(now = new Date()) {
  if (getPreviewDay() !== null) return null;
  const unlocked = getUnlockedDay(now);
  if (unlocked >= 24) return null;
  return new Date(CALENDAR_YEAR, DECEMBER, unlocked + 1);
}

export function formatCountdown(milliseconds) {
  const totalMinutes = Math.max(1, Math.ceil(milliseconds / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} min`;
  return `${hours} h ${String(minutes).padStart(2, "0")}`;
}

export const shortDate = (day) => `${day === 1 ? "1er" : day} déc.`;
export const longDate = (day) => `${day === 1 ? "1er" : day} décembre`;
