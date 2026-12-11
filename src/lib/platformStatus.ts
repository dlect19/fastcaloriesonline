/**
 * Platform-wide status: maintenance mode and scheduled store closures.
 *
 * Stored as JSON in platform_settings (key "platform_status"), edited in
 * Admin → Platform Status. The same rules are enforced on the server by the
 * database function public.platform_ordering_block_reason(), so keep the two
 * in step: times are Africa/Lagos, a window closes stores on its days from
 * `from` until `to`; if `to` is not after `from` the window runs past midnight
 * into the next day (00:00 → 00:00 closes the whole day).
 */

export const PLATFORM_STATUS_KEY = 'platform_status';
export const LAGOS_TZ = 'Africa/Lagos';

export type MaintenanceKind = 'planned' | 'emergency';

export interface MaintenanceSettings {
  enabled: boolean;
  kind: MaintenanceKind;
  title: string;
  message: string;
  /** ISO time it is expected to be resolved (optional, shown to users). */
  expected_end_at: string | null;
}

export interface ClosureWindow {
  id: string;
  /** 0 = Sunday … 6 = Saturday (Lagos time). */
  days: number[];
  /** "HH:MM" 24-hour, Lagos time. */
  from: string;
  to: string;
}

export interface ClosureSettings {
  enabled: boolean;
  title: string;
  message: string;
  windows: ClosureWindow[];
}

export interface PlatformStatus {
  maintenance: MaintenanceSettings;
  closures: ClosureSettings;
  updated_at?: string | null;
}

export const DEFAULT_MAINTENANCE_MESSAGE =
  "We're improving FastCalories. You can still browse, but new orders are paused for now.";
export const DEFAULT_CLOSURE_MESSAGE = 'All stores are closed right now. Please check back when we reopen.';

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const defaultPlatformStatus = (): PlatformStatus => ({
  maintenance: {
    enabled: false,
    kind: 'planned',
    title: 'Under maintenance',
    message: DEFAULT_MAINTENANCE_MESSAGE,
    expected_end_at: null,
  },
  closures: {
    enabled: false,
    title: 'Stores closed today',
    message: 'All stores are closed today. We reopen tomorrow morning.',
    windows: [{ id: 'sunday', days: [0], from: '00:00', to: '00:00' }],
  },
});

const TIME_RE = /^([01]?\d|2[0-4]):([0-5]\d)$/;

/** "HH:MM" → minutes after midnight (24:00 → 1440), or null if invalid. */
export function toMinutes(hhmm: string | null | undefined): number | null {
  const m = TIME_RE.exec(String(hhmm ?? '').trim());
  if (!m) return null;
  const mins = Number(m[1]) * 60 + Number(m[2]);
  return mins > 1440 ? null : mins;
}

/** Parse the stored JSON safely; anything missing falls back to "off". */
export function parsePlatformStatus(raw: unknown): PlatformStatus {
  const base = defaultPlatformStatus();
  let v: any = raw;
  if (typeof raw === 'string') {
    try { v = JSON.parse(raw); } catch { return { ...base, closures: { ...base.closures, windows: [] } }; }
  }
  if (!v || typeof v !== 'object') return { ...base, closures: { ...base.closures, windows: [] } };
  const m = v.maintenance ?? {};
  const c = v.closures ?? {};
  const windows: ClosureWindow[] = Array.isArray(c.windows)
    ? c.windows
        .map((w: any, i: number) => ({
          id: String(w?.id ?? `w${i}`),
          days: Array.isArray(w?.days)
            ? [...new Set<number>(w.days.map(Number).filter((d: number) => Number.isInteger(d) && d >= 0 && d <= 6))].sort()
            : [],
          from: String(w?.from ?? ''),
          to: String(w?.to ?? ''),
        }))
        .filter((w: ClosureWindow) => toMinutes(w.from) !== null && toMinutes(w.to) !== null)
    : [];
  return {
    maintenance: {
      enabled: m.enabled === true,
      kind: m.kind === 'emergency' ? 'emergency' : 'planned',
      title: typeof m.title === 'string' && m.title.trim() ? m.title : base.maintenance.title,
      message: typeof m.message === 'string' ? m.message : base.maintenance.message,
      expected_end_at: typeof m.expected_end_at === 'string' && m.expected_end_at ? m.expected_end_at : null,
    },
    closures: {
      enabled: c.enabled === true,
      title: typeof c.title === 'string' && c.title.trim() ? c.title : base.closures.title,
      message: typeof c.message === 'string' ? c.message : base.closures.message,
      windows,
    },
    updated_at: typeof v.updated_at === 'string' ? v.updated_at : null,
  };
}

/** Day of week (0 = Sunday) and minutes after midnight in Lagos for a moment. */
export function lagosClock(at: Date): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: LAGOS_TZ, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(at);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const day = DAY_SHORT.indexOf(get('weekday'));
  return { day: day < 0 ? 0 : day, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

/** True if a window closes stores at the given Lagos day/minute. */
export function windowCoversClock(w: ClosureWindow, day: number, minutes: number): boolean {
  const from = toMinutes(w.from);
  const to = toMinutes(w.to);
  if (from === null || to === null) return false;
  if (to > from) return w.days.includes(day) && minutes >= from && minutes < to;
  // Runs past midnight (or a full 24 hours when from === to).
  const prevDay = (day + 6) % 7;
  return (w.days.includes(day) && minutes >= from) || (w.days.includes(prevDay) && minutes < to);
}

export function activeClosureWindow(status: PlatformStatus, at: Date = new Date()): ClosureWindow | null {
  if (!status.closures.enabled) return null;
  const { day, minutes } = lagosClock(at);
  return status.closures.windows.find((w) => windowCoversClock(w, day, minutes)) ?? null;
}

/** Next moment (to the minute, within 8 days) when no closure window applies. */
export function nextReopenAt(status: PlatformStatus, at: Date = new Date()): Date | null {
  if (!activeClosureWindow(status, at)) return null;
  const start = new Date(Math.ceil(at.getTime() / 60000) * 60000);
  for (let i = 1; i <= 8 * 24 * 60; i++) {
    const t = new Date(start.getTime() + i * 60000);
    if (!activeClosureWindow(status, t)) return t;
  }
  return null;
}

export type BlockKind = 'maintenance' | 'closure';

export interface OrderingBlock {
  kind: BlockKind;
  emergency: boolean;
  title: string;
  message: string;
  /** Maintenance: expected resolution time. Closure: when stores reopen. */
  until: Date | null;
  /** Changes whenever the admin changes the notice — used to re-show the pop-up. */
  signature: string;
}

/** What blocks new orders right now, if anything. Maintenance wins over closures. */
export function currentOrderingBlock(status: PlatformStatus, at: Date = new Date()): OrderingBlock | null {
  const m = status.maintenance;
  if (m.enabled) {
    const until = m.expected_end_at ? new Date(m.expected_end_at) : null;
    return {
      kind: 'maintenance',
      emergency: m.kind === 'emergency',
      title: m.title || (m.kind === 'emergency' ? 'Emergency maintenance' : 'Under maintenance'),
      message: m.message?.trim() || DEFAULT_MAINTENANCE_MESSAGE,
      until: until && !Number.isNaN(until.getTime()) ? until : null,
      signature: `m:${m.kind}:${m.title}:${m.message}:${m.expected_end_at ?? ''}:${status.updated_at ?? ''}`,
    };
  }
  const w = activeClosureWindow(status, at);
  if (w) {
    return {
      kind: 'closure',
      emergency: false,
      title: status.closures.title || 'Stores closed',
      message: status.closures.message?.trim() || DEFAULT_CLOSURE_MESSAGE,
      until: nextReopenAt(status, at),
      signature: `c:${w.id}:${status.closures.title}:${status.closures.message}:${status.updated_at ?? ''}:${lagosClock(at).day}`,
    };
  }
  return null;
}

/** e.g. "Sun 7:00 am" / "today 4:30 pm" in Lagos time. */
export function formatLagosTime(d: Date, now: Date = new Date()): string {
  const sameDay = lagosClock(d).day === lagosClock(now).day && Math.abs(d.getTime() - now.getTime()) < 24 * 3600 * 1000;
  const time = new Intl.DateTimeFormat('en-NG', { timeZone: LAGOS_TZ, hour: 'numeric', minute: '2-digit', hour12: true }).format(d);
  if (sameDay) return `today ${time}`;
  const tomorrow = lagosClock(new Date(now.getTime() + 24 * 3600 * 1000)).day === lagosClock(d).day
    && d.getTime() - now.getTime() < 48 * 3600 * 1000;
  if (tomorrow) return `tomorrow ${time}`;
  const day = new Intl.DateTimeFormat('en-NG', { timeZone: LAGOS_TZ, weekday: 'long', day: 'numeric', month: 'short' }).format(d);
  return `${day}, ${time}`;
}

/** Plain-English summary of a window, e.g. "Sunday, all day" or "Every day, 4:00 pm – 7:00 am". */
export function describeWindow(w: ClosureWindow): string {
  const days = w.days.length === 7
    ? 'Every day'
    : w.days.length === 0
      ? 'No days selected'
      : w.days.map((d) => DAY_NAMES[d]).join(', ');
  const from = toMinutes(w.from);
  const to = toMinutes(w.to);
  if (from === null || to === null) return `${days}, invalid time`;
  if ((from === 0 && (to === 0 || to === 1440))) return `${days}, all day`;
  const fmt = (mins: number) => {
    const h = Math.floor(mins / 60) % 24;
    const m = mins % 60;
    const ampm = h < 12 ? 'am' : 'pm';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${String(m).padStart(2, '0')} ${ampm}`;
  };
  const overnight = to <= from ? ' (next day)' : '';
  return `${days}, ${fmt(from)} – ${fmt(to)}${overnight}`;
}
