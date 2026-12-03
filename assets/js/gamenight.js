// Game Night: public games are open every day, all day. The Th3 SpaceIO
// community still plays together live on Sundays at 7pm.
//
// To limit public play to certain days again, set FRIDAY_ONLY to true and edit
// GAME_DAYS (0 = Sunday ... 6 = Saturday). Days run midnight to midnight West
// Africa Time (WAT, UTC+1 all year). Team boards (?team=...) are always open.
export const FRIDAY_ONLY = false;   // false = open every day (the name is historical)
export const GAME_DAYS = [5, 0];   // Friday and Sunday
export const GAME_NIGHT_URL = 'https://th3spaceio.pages.dev/game-night';

const WAT_OFFSET_MS = 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const wat = (now) => new Date(now + WAT_OFFSET_MS); // read the UTC fields as WAT

export function isGameNight(now = Date.now(), fridayOnly = FRIDAY_ONLY) {
  if (!fridayOnly) return true;
  return GAME_DAYS.includes(wat(now).getUTCDay());
}

/** The instant the next game day starts in WAT. Today counts if it is a game day. */
export function nextGameNight(now = Date.now()) {
  const w = wat(now);
  const daysUntil = Math.min(...GAME_DAYS.map((d) => (d - w.getUTCDay() + 7) % 7));
  const startWat = Date.UTC(w.getUTCFullYear(), w.getUTCMonth(), w.getUTCDate()) + daysUntil * DAY_MS;
  return new Date(startWat - WAT_OFFSET_MS);
}

/** "Friday 13 November" or "Sunday 15 November". */
export function nextGameNightLabel(now = Date.now()) {
  const d = wat(nextGameNight(now).getTime());
  return `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}
