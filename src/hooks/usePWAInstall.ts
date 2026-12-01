import { useState, useEffect, useCallback } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

// Chrome fires `beforeinstallprompt` once, early in page load — often before the
// screen that offers "Add to Home screen" has mounted. Capture it at module load
// (this module is imported from main.tsx) so later components can still use it.
let capturedPrompt: BeforeInstallPromptEvent | null = null;
let installedFlag = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((fn) => fn());

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    capturedPrompt = e as BeforeInstallPromptEvent;
    notify();
  });
  window.addEventListener('appinstalled', () => {
    installedFlag = true;
    capturedPrompt = null;
    notify();
  });
}

const isStandaloneNow = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(display-mode: standalone)').matches ||
    // iOS Safari home-screen apps
    (navigator as Navigator & { standalone?: boolean }).standalone === true);

export function usePWAInstall() {
  const [, force] = useState(0);

  useEffect(() => {
    const fn = () => force((n) => n + 1);
    listeners.add(fn);
    return () => { listeners.delete(fn); };
  }, []);

  const install = useCallback(async () => {
    const prompt = capturedPrompt;
    if (!prompt) return false;
    capturedPrompt = null;
    await prompt.prompt();
    const { outcome } = await prompt.userChoice;
    notify();
    return outcome === 'accepted';
  }, []);

  return {
    isInstallable: !!capturedPrompt,
    isInstalled: installedFlag || isStandaloneNow(),
    install,
  };
}
