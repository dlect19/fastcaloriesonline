import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  currentOrderingBlock, describeWindow, lagosClock, nextReopenAt, parsePlatformStatus, windowCoversClock,
  type PlatformStatus,
} from '@/lib/platformStatus';

const schedule = (extra: Partial<PlatformStatus['closures']> = {}): PlatformStatus => parsePlatformStatus({
  maintenance: { enabled: false },
  closures: {
    enabled: true,
    title: 'Stores closed',
    message: 'Closed Sunday',
    windows: [
      { id: 'a', days: [0], from: '00:00', to: '00:00' },
      { id: 'b', days: [1, 2, 3, 4, 5, 6], from: '22:00', to: '07:00' },
    ],
    ...extra,
  },
  updated_at: '2026-12-11T08:00:00Z',
});

// Same moments as the database dry-run (Lagos = UTC+1).
const cases: [string, boolean][] = [
  ['2026-12-13T09:00:00Z', true],  // Sun 10:00 am
  ['2026-12-12T20:30:00Z', false], // Sat 9:30 pm
  ['2026-12-12T22:30:00Z', true],  // Sat 11:30 pm
  ['2026-12-13T23:10:00Z', false], // Mon 12:10 am (Sunday window ends at midnight)
  ['2026-12-14T05:30:00Z', false], // Mon 6:30 am (no Sunday-night window)
  ['2026-12-15T05:30:00Z', true],  // Tue 6:30 am (Mon 10 pm → Tue 7 am)
  ['2026-12-15T11:00:00Z', false], // Tue noon
];

describe('platform status — scheduled closures', () => {
  it('uses Lagos time', () => {
    expect(lagosClock(new Date('2026-12-13T09:00:00Z'))).toEqual({ day: 0, minutes: 600 });
    expect(lagosClock(new Date('2026-12-13T23:10:00Z'))).toEqual({ day: 1, minutes: 10 });
  });

  it.each(cases)('at %s closed = %s (matches the database rule)', (iso, closed) => {
    const block = currentOrderingBlock(schedule(), new Date(iso));
    expect(!!block).toBe(closed);
    if (block) {
      expect(block.kind).toBe('closure');
      expect(block.message).toBe('Closed Sunday');
    }
  });

  it('does nothing when the schedule is switched off', () => {
    expect(currentOrderingBlock(schedule({ enabled: false }), new Date('2026-12-13T09:00:00Z'))).toBeNull();
  });

  it('works out when stores reopen', () => {
    const reopen = nextReopenAt(schedule(), new Date('2026-12-13T09:00:00Z')); // Sun 10 am
    expect(reopen?.toISOString()).toBe('2026-12-13T23:00:00.000Z'); // Mon 00:00 Lagos
    const morning = nextReopenAt(schedule(), new Date('2026-12-15T05:30:00Z')); // Tue 6:30 am
    expect(morning?.toISOString()).toBe('2026-12-15T06:00:00.000Z'); // Tue 7:00 am Lagos
  });

  it('handles same-day and overnight windows', () => {
    const w = { id: 'x', days: [5], from: '16:00', to: '18:00' };
    expect(windowCoversClock(w, 5, 16 * 60)).toBe(true);
    expect(windowCoversClock(w, 5, 18 * 60)).toBe(false);
    expect(windowCoversClock(w, 4, 17 * 60)).toBe(false);
  });

  it('describes windows in plain English', () => {
    expect(describeWindow({ id: 'a', days: [0], from: '00:00', to: '00:00' })).toBe('Sunday, all day');
    expect(describeWindow({ id: 'b', days: [0, 1, 2, 3, 4, 5, 6], from: '16:00', to: '07:00' }))
      .toBe('Every day, 4:00 pm – 7:00 am (next day)');
  });
});

describe('platform status — maintenance', () => {
  it('pauses orders, shows the message and expected time, and beats closures', () => {
    const s = parsePlatformStatus({
      maintenance: { enabled: true, kind: 'emergency', title: 'Emergency maintenance', message: 'Payments are down', expected_end_at: '2026-12-11T12:00:00Z' },
      closures: schedule().closures,
    });
    const b = currentOrderingBlock(s, new Date('2026-12-13T09:00:00Z'));
    expect(b?.kind).toBe('maintenance');
    expect(b?.emergency).toBe(true);
    expect(b?.message).toBe('Payments are down');
    expect(b?.until?.toISOString()).toBe('2026-12-11T12:00:00.000Z');
  });

  it('treats missing or broken settings as "open"', () => {
    expect(currentOrderingBlock(parsePlatformStatus(null))).toBeNull();
    expect(currentOrderingBlock(parsePlatformStatus('not json'))).toBeNull();
    expect(currentOrderingBlock(parsePlatformStatus({ closures: { enabled: true, windows: [{ days: [0], from: '99:00', to: 'x' }] } }))).toBeNull();
  });
});

describe('ordering entry points are guarded', () => {
  it.each([
    ['src/components/vendor/ProductCard.tsx', 'guardOrdering()'],
    ['src/components/vendor/ComboCard.tsx', 'guardOrdering()'],
    ['src/pages/VendorDetail.tsx', 'guardOrdering()'],
    ['src/components/cart/VendorCheckoutSection.tsx', 'guardOrdering()'],
    ['src/hooks/useCart.tsx', 'guardOrdering()'],
  ])('%s', (file, needle) => {
    expect(readFileSync(file, 'utf8')).toContain(needle);
  });
});
