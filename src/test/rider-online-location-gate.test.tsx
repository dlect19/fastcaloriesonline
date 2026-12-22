import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';

const cap = vi.hoisted(() => ({ native: false, plugins: new Set<string>() }));
const nativeGeo = vi.hoisted(() => ({ checkPermissions: vi.fn(), requestPermissions: vi.fn() }));
const legacy = vi.hoisted(() => ({
  requestLocationWithDisclosure: vi.fn(), startService: vi.fn(), startForegroundService: vi.fn(), stopService: vi.fn(),
}));
const toast = vi.hoisted(() => vi.fn());

vi.mock('@/integrations/supabase/client', () => ({ supabase: {} }));
vi.mock('@/hooks/use-toast', () => ({ toast }));
vi.mock('@/plugins/RiderServicePlugin', () => ({ default: legacy }));
vi.mock('@capacitor/core', () => ({
  registerPlugin: () => ({}),
  Capacitor: {
    isNativePlatform: () => cap.native,
    getPlatform: () => (cap.native ? 'android' : 'web'),
    isPluginAvailable: (n: string) => cap.native && cap.plugins.has(n),
  },
}));
vi.mock('@capacitor/geolocation', () => ({ Geolocation: nativeGeo }));

import { useEnsureLocationPermissions } from '@/hooks/useEnsureLocationPermissions';

const setWebGeo = (impl: (ok: any, fail: any) => void) =>
  Object.defineProperty(navigator, 'geolocation', { configurable: true, value: { getCurrentPosition: impl } });
const run = async () => {
  const { result } = renderHook(() => useEnsureLocationPermissions());
  let ok = false;
  await act(async () => { ok = await result.current.ensureLocationPermissions(); });
  return ok;
};

beforeEach(() => {
  cap.native = false; cap.plugins = new Set();
  toast.mockReset();
  [...Object.values(nativeGeo), ...Object.values(legacy)].forEach((f: any) => f.mockReset());
});

describe('rider go-online location gate', () => {
  it('web: allowed location lets the rider go online without background access', async () => {
    setWebGeo((ok) => ok({}));
    expect(await run()).toBe(true);
    expect(toast).not.toHaveBeenCalled();
    expect(legacy.requestLocationWithDisclosure).not.toHaveBeenCalled();
  });

  it('web: a blocked site permission keeps the rider offline with real guidance', async () => {
    setWebGeo((_ok, fail) => fail({ code: 1 }));
    expect(await run()).toBe(false);
    expect(toast.mock.calls[0][0].title).not.toBe('Could not request location');
  });

  it('web: weak GPS signal does not block going online', async () => {
    setWebGeo((_ok, fail) => fail({ code: 2 }));
    expect(await run()).toBe(true);
  });

  it('app without the disclosure plugin uses the standard app permission', async () => {
    cap.native = true; cap.plugins = new Set(['Geolocation']);
    nativeGeo.checkPermissions.mockResolvedValue({ location: 'prompt', coarseLocation: 'prompt' });
    nativeGeo.requestPermissions.mockResolvedValue({ location: 'granted', coarseLocation: 'granted' });
    expect(await run()).toBe(true);
    expect(legacy.requestLocationWithDisclosure).not.toHaveBeenCalled();
    expect(toast).not.toHaveBeenCalled();
  });

  it('app: refused permission keeps the rider offline', async () => {
    cap.native = true; cap.plugins = new Set(['Geolocation']);
    nativeGeo.checkPermissions.mockResolvedValue({ location: 'denied', coarseLocation: 'denied' });
    nativeGeo.requestPermissions.mockResolvedValue({ location: 'denied', coarseLocation: 'denied' });
    expect(await run()).toBe(false);
  });

  it('app: a disclosure plugin that is not implemented falls back instead of erroring', async () => {
    cap.native = true; cap.plugins = new Set(['Geolocation', 'RiderServicePlugin']);
    legacy.requestLocationWithDisclosure.mockRejectedValue({ code: 'UNIMPLEMENTED', message: 'not implemented on android' });
    nativeGeo.checkPermissions.mockResolvedValue({ location: 'granted', coarseLocation: 'granted' });
    expect(await run()).toBe(true);
    expect(toast).not.toHaveBeenCalled();
  });

  it('app with the disclosure plugin still requires its always-on grant', async () => {
    cap.native = true; cap.plugins = new Set(['Geolocation', 'RiderServicePlugin']);
    legacy.requestLocationWithDisclosure.mockResolvedValue({ location: 'granted', backgroundLocation: 'denied' });
    expect(await run()).toBe(false);
    expect(toast.mock.calls[0][0].title).toBe('Always-on location required');
  });
});
