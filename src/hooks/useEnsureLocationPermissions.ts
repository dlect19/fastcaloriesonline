/**
 * useEnsureLocationPermissions
 *
 * Location gate for the rider "go online" switch.
 * - Installed app with the RiderServicePlugin: its Prominent Disclosure flow.
 * - Installed app without it: the standard @capacitor/geolocation permission.
 * - Browser/PWA: the browser prompt (no background access exists or is required).
 * Only a real refusal keeps the rider offline; GPS signal problems do not.
 */

import { useCallback, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { toast } from '@/hooks/use-toast';
import RiderServicePlugin from '@/plugins/RiderServicePlugin';
import { detectRuntime, isUnimplementedError } from '@/lib/nativeRuntime';
import { classifyWebError, GEO_HELP, webPreflight, type GeoProblem, type WebPermState } from '@/lib/riderGeoDiagnostics';
import { nativePermission } from '@/hooks/useRiderLiveTracking';

export type LocationPermissionStatus = 'granted' | 'denied' | 'unknown';

/** Problems that mean the rider has not allowed location; anything else (slow GPS, no signal) must not block going online. */
const BLOCKING: GeoProblem[] = ['site_permission_denied', 'app_permission_denied', 'permission_prompt', 'insecure_context', 'unsupported', 'app_update_required'];

/** Browser/PWA: ask with the normal browser prompt. Background access does not exist on the web and is never required. */
async function webLocationProblem(): Promise<GeoProblem | null> {
  const pre = webPreflight({
    secure: typeof window !== 'undefined' && window.isSecureContext !== false,
    hasGeo: typeof navigator !== 'undefined' && 'geolocation' in navigator,
  });
  if (pre) return pre;
  const code = await new Promise<number | null>((resolve) => {
    navigator.geolocation.getCurrentPosition(() => resolve(null), (e) => resolve(e?.code ?? 2), { timeout: 10000, maximumAge: 120000 });
  });
  if (code !== 1) return null;
  let perm: WebPermState = 'unknown';
  try { perm = ((await (navigator as any).permissions?.query?.({ name: 'geolocation' }))?.state as WebPermState) || 'unknown'; } catch { /* keep unknown */ }
  return classifyWebError(1, perm);
}

export function useEnsureLocationPermissions() {
  const [status, setStatus] = useState<LocationPermissionStatus>('unknown');
  const [checking, setChecking] = useState(false);

  const ensureLocationPermissions = useCallback(async (): Promise<boolean> => {
    setChecking(true);
    try {
      const runtime = detectRuntime();
      let problem: GeoProblem | null;

      if (!runtime.bridge) {
        problem = await webLocationProblem();
      } else {
        // Installed app: use the disclosure plugin only when this build really has it.
        let viaDisclosure: boolean | null = null;
        if (Capacitor.isPluginAvailable('RiderServicePlugin')) {
          try {
            const result = await RiderServicePlugin.requestLocationWithDisclosure();
            viaDisclosure = result.location === 'granted' && result.backgroundLocation === 'granted';
          } catch (err) {
            if (!isUnimplementedError(err)) throw err;
          }
        }
        if (viaDisclosure === true) {
          setStatus('granted');
          try {
            await RiderServicePlugin.startService();
            await RiderServicePlugin.startForegroundService({
              title: 'Online',
              body: 'You are ready to receive orders',
              channelId: 'rider_foreground',
            });
          } catch (err) {
            console.error('[ensureLocationPermissions] startService failed', err);
          }
          return true;
        }
        if (viaDisclosure === false) {
          setStatus('denied');
          toast({
            title: 'Always-on location required',
            description:
              'To receive delivery orders while the app is in the background, please allow always-on location access.',
            variant: 'destructive',
          });
          return false;
        }
        // No disclosure plugin in this build: standard app location permission.
        problem = (await nativePermission(true)).problem;
      }

      if (problem && BLOCKING.includes(problem)) {
        setStatus('denied');
        toast({ title: GEO_HELP[problem].title, description: GEO_HELP[problem].body, variant: 'destructive' });
        return false;
      }
      setStatus('granted');
      return true;
    } catch (err) {
      console.error('[ensureLocationPermissions] failed', err);
      setStatus('denied');
      toast({
        title: 'Could not request location',
        description: 'Something went wrong while requesting location permission. Please try again.',
        variant: 'destructive',
      });
      return false;
    } finally {
      setChecking(false);
    }
  }, []);

  const stopLocationService = useCallback(async () => {
    try {
      await RiderServicePlugin.stopService();
    } catch (err) {
      console.error('[ensureLocationPermissions] stopService failed', err);
    }
  }, []);

  return {
    status,
    checking,
    isNative: Capacitor.isNativePlatform(),
    ensureLocationPermissions,
    stopLocationService,
  };
}
