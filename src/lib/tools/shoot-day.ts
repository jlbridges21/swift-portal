/**
 * Shoots per day planner (/tools/shoots-per-day-calculator). Pure functions, no I/O, so the
 * page, the client component and quick checks share one source of truth.
 *
 * Model: shoots are placed one after another from the start of the working window. After each
 * shoot comes the buffer, then lunch (once, when it's due), then the drive to the next shoot.
 * A shoot is only placed if it ends inside the window (and, if chosen, you can still drive home
 * by the end time). An optional twilight shoot is a fixed anchor at the end of the day: daytime
 * shoots must finish early enough to buffer and drive to it.
 */

export type ShootType = "photos" | "drone" | "video";
export type DayMix = ShootType | "mix";

export type ShootDayState = {
  /** Minutes after midnight. */
  dayStart: number;
  dayEnd: number;
  photosMin: number;
  droneMin: number;
  videoMin: number;
  mix: DayMix;
  driveMin: number;
  bufferMin: number;
  /** Drive to the first shoot. */
  firstDriveMin: number;
  /** true: the first drive happens inside working hours (first shoot starts later). */
  firstDriveInHours: boolean;
  /** true: the last shoot must leave time to drive home before the end time. */
  homeByEnd: boolean;
  lunch: boolean;
  lunchMin: number;
  /** Lunch happens at the first break at or after this time. */
  lunchAfter: number;
  twilight: boolean;
  /** Time you arrive at the twilight shoot. */
  twilightArrive: number;
  twilightMin: number;
};

export const SHOOT_DAY_DEFAULTS: ShootDayState = {
  dayStart: 8 * 60,
  dayEnd: 17 * 60,
  photosMin: 75,
  droneMin: 105,
  videoMin: 150,
  mix: "photos",
  driveMin: 25,
  bufferMin: 15,
  firstDriveMin: 20,
  firstDriveInHours: false,
  homeByEnd: false,
  lunch: true,
  lunchMin: 30,
  lunchAfter: 11 * 60 + 30,
  twilight: false,
  twilightArrive: 16 * 60 + 30,
  twilightMin: 75,
};

export const TYPE_LABEL: Record<ShootType, string> = { photos: "Photos", drone: "Photos + drone", video: "Video" };
const MIX_ORDER: ShootType[] = ["photos", "drone", "video"];
const MAX_SHOOTS = 20;

export type BlockKind = "drive" | "shoot" | "buffer" | "lunch" | "twilight" | "open";
export type Block = { kind: BlockKind; start: number; end: number; label: string; type?: ShootType };

export type ShootDayPlan = {
  blocks: Block[];
  /** Daytime shoots (twilight not included). */
  dayShoots: number;
  /** Daytime shoots plus the twilight shoot, if it fits. */
  totalShoots: number;
  twilightFits: boolean;
  /** Where the next daytime shoot would start, and whether it fits. */
  nextStart: number | null;
  nextFits: boolean;
  /** Latest time a daytime shoot may end. */
  lastEnd: number;
  /** Minutes on the road inside the plan. */
  driveTotal: number;
  shootTotal: number;
  /** Problem with the inputs, if any. */
  error: string | null;
};

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Number.isFinite(n) ? Math.round(n) : lo));

export function sanitizeShootDay(s: ShootDayState): ShootDayState {
  const d = SHOOT_DAY_DEFAULTS;
  const num = (v: unknown, lo: number, hi: number, fallback: number) => (typeof v === "number" && Number.isFinite(v) ? clamp(v, lo, hi) : fallback);
  const mix: DayMix = s.mix === "drone" || s.mix === "video" || s.mix === "mix" ? s.mix : "photos";
  return {
    dayStart: num(s.dayStart, 0, 24 * 60 - 1, d.dayStart),
    dayEnd: num(s.dayEnd, 0, 24 * 60 - 1, d.dayEnd),
    photosMin: num(s.photosMin, 15, 480, d.photosMin),
    droneMin: num(s.droneMin, 15, 480, d.droneMin),
    videoMin: num(s.videoMin, 15, 600, d.videoMin),
    mix,
    driveMin: num(s.driveMin, 0, 240, d.driveMin),
    bufferMin: num(s.bufferMin, 0, 120, d.bufferMin),
    firstDriveMin: num(s.firstDriveMin, 0, 240, d.firstDriveMin),
    firstDriveInHours: s.firstDriveInHours === true,
    homeByEnd: s.homeByEnd === true,
    lunch: s.lunch !== false,
    lunchMin: num(s.lunchMin, 0, 120, d.lunchMin),
    lunchAfter: num(s.lunchAfter, 0, 24 * 60 - 1, d.lunchAfter),
    twilight: s.twilight === true,
    twilightArrive: num(s.twilightArrive, 0, 24 * 60 - 1, d.twilightArrive),
    twilightMin: num(s.twilightMin, 15, 240, d.twilightMin),
  };
}

export function shootTypeAt(mix: DayMix, i: number): ShootType {
  return mix === "mix" ? MIX_ORDER[i % MIX_ORDER.length] : mix;
}

export function shootLength(s: ShootDayState, t: ShootType): number {
  return t === "photos" ? s.photosMin : t === "drone" ? s.droneMin : s.videoMin;
}

export function planShootDay(s: ShootDayState): ShootDayPlan {
  const blocks: Block[] = [];
  const empty = (error: string): ShootDayPlan => ({
    blocks: [],
    dayShoots: 0,
    totalShoots: 0,
    twilightFits: false,
    nextStart: null,
    nextFits: false,
    lastEnd: s.dayEnd,
    driveTotal: 0,
    shootTotal: 0,
    error,
  });
  if (s.dayEnd <= s.dayStart) return empty("The end time must be later than the start time.");

  // Daytime shoots must end early enough to buffer and drive to the twilight shoot.
  const twilightCut = s.twilight ? s.twilightArrive - s.bufferMin - s.driveMin : Number.POSITIVE_INFINITY;
  const lastEnd = Math.min(s.dayEnd, twilightCut);
  // When you need to be home by the end time, the last shoot also leaves time for that drive.
  const homeDrive = s.homeByEnd && !s.twilight ? s.firstDriveMin : 0;

  let t = s.dayStart;
  if (s.firstDriveMin > 0) {
    if (s.firstDriveInHours) {
      blocks.push({ kind: "drive", start: t, end: t + s.firstDriveMin, label: "Drive to the first shoot" });
      t += s.firstDriveMin;
    } else {
      blocks.push({ kind: "drive", start: t - s.firstDriveMin, end: t, label: "Drive to the first shoot (before hours)" });
    }
  }

  let lunchDone = !s.lunch || s.lunchMin === 0;
  let dayShoots = 0;
  let nextStart: number | null = null;
  let nextFits = false;
  // Blocks that only make sense if another shoot follows (buffer, lunch, drive).
  let pending: Block[] = [];

  for (let i = 0; i <= MAX_SHOOTS; i++) {
    const type = shootTypeAt(s.mix, i);
    const len = shootLength(s, type);
    const end = t + len;
    const fits = end <= lastEnd && end + homeDrive <= s.dayEnd && i < MAX_SHOOTS;
    if (!fits) {
      nextStart = t;
      nextFits = false;
      break;
    }
    blocks.push(...pending);
    pending = [];
    blocks.push({ kind: "shoot", start: t, end, label: `Shoot ${i + 1}: ${TYPE_LABEL[type]}`, type });
    dayShoots++;
    t = end;
    if (s.bufferMin > 0) {
      pending.push({ kind: "buffer", start: t, end: t + s.bufferMin, label: "Buffer" });
      t += s.bufferMin;
    }
    if (!lunchDone && t >= s.lunchAfter) {
      pending.push({ kind: "lunch", start: t, end: t + s.lunchMin, label: "Lunch" });
      t += s.lunchMin;
      lunchDone = true;
    }
    if (s.driveMin > 0) {
      pending.push({ kind: "drive", start: t, end: t + s.driveMin, label: "Drive to the next shoot" });
      t += s.driveMin;
    }
  }

  // No daytime shoot fits: the drive to a "first shoot" doesn't happen.
  if (dayShoots === 0) blocks.length = 0;

  let twilightFits = false;
  if (s.twilight) {
    const lastBlockEnd = blocks.length ? Math.max(...blocks.map((b) => b.end)) : s.dayStart;
    // Before the first daytime shoot the drive to twilight starts from wherever you begin.
    const leave = s.twilightArrive - s.driveMin - (dayShoots > 0 ? s.bufferMin : 0);
    twilightFits = leave >= lastBlockEnd || (dayShoots === 0 && s.twilightArrive >= s.dayStart);
    if (twilightFits) {
      if (dayShoots > 0 && s.bufferMin > 0) blocks.push({ kind: "buffer", start: lastBlockEnd, end: lastBlockEnd + s.bufferMin, label: "Buffer" });
      const afterBuffer = dayShoots > 0 ? lastBlockEnd + s.bufferMin : lastBlockEnd;
      const driveStart = s.twilightArrive - s.driveMin;
      if (driveStart > afterBuffer) blocks.push({ kind: "open", start: afterBuffer, end: driveStart, label: "Open time" });
      if (s.driveMin > 0) blocks.push({ kind: "drive", start: driveStart, end: s.twilightArrive, label: "Drive to the twilight shoot" });
      blocks.push({ kind: "twilight", start: s.twilightArrive, end: s.twilightArrive + s.twilightMin, label: "Twilight shoot" });
    }
  }

  blocks.sort((a, b) => a.start - b.start);
  const sum = (k: BlockKind[]) => blocks.filter((b) => k.includes(b.kind)).reduce((n, b) => n + (b.end - b.start), 0);

  return {
    blocks,
    dayShoots,
    totalShoots: dayShoots + (twilightFits ? 1 : 0),
    twilightFits,
    nextStart,
    nextFits,
    lastEnd,
    driveTotal: sum(["drive"]),
    shootTotal: sum(["shoot", "twilight"]),
    error: s.twilight && !twilightFits ? "The twilight arrival time is too early for this schedule. Move it later or shorten the day." : null,
  };
}

/** "8:05 AM". Minutes past midnight; values past 24h wrap. */
export function fmtClock(min: number): string {
  const m = ((Math.round(min) % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60);
  const mm = m % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(mm).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

/** "1 hr 15 min". */
export function fmtDuration(min: number): string {
  const m = Math.max(0, Math.round(min));
  if (m < 60) return `${m} min`;
  return m % 60 ? `${Math.floor(m / 60)} hr ${m % 60} min` : `${Math.floor(m / 60)} hr`;
}

/** "08:30" for <input type="time">. */
export function toTimeInput(min: number): string {
  const m = ((Math.round(min) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

export function fromTimeInput(v: string): number | null {
  const m = /^(\d{1,2}):(\d{2})/.exec(v);
  if (!m) return null;
  const h = Number(m[1]);
  const mm = Number(m[2]);
  return h < 24 && mm < 60 ? h * 60 + mm : null;
}

/** Plain-text schedule for copying into notes or a calendar. */
export function planText(s: ShootDayState, p: ShootDayPlan): string {
  if (p.error && !p.blocks.length) return p.error;
  const lines = p.blocks.map((b) => `${fmtClock(b.start)} to ${fmtClock(b.end)}  ${b.label}`);
  const head = `${p.totalShoots} shoot${p.totalShoots === 1 ? "" : "s"} (${fmtClock(s.dayStart)} to ${fmtClock(s.dayEnd)} working window)`;
  return [head, "", ...lines].join("\n");
}
