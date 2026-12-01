import { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { MoreVertical, Plus, Share, Smartphone, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePWAInstall } from '@/hooks/usePWAInstall';

const DISMISS_KEY = 'fc_vendor_install_tip_dismissed_at';
const SHOW_AGAIN_AFTER_MS = 14 * 24 * 60 * 60 * 1000; // two weeks
const VENDOR_MANIFEST = '/vendor-manifest.webmanifest';

/**
 * While a vendor screen is open, point the page's web-app manifest at the vendor
 * manifest, so "Add to Home screen" creates a "FastCalories Vendor" icon that opens
 * the vendor dashboard (the default manifest opens the customer home page).
 */
export function useVendorManifest() {
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
    if (!link) return;
    const original = link.getAttribute('href');
    link.setAttribute('href', VENDOR_MANIFEST);
    return () => {
      if (original) link.setAttribute('href', original);
    };
  }, []);
}

const isIOS = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

/**
 * Replaces the old "Download Vendor App" banner (which sent vendors to the customer
 * app). Vendors add the always-up-to-date web portal to their Home screen instead.
 */
export function VendorInstallTip() {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [dismissed, setDismissed] = useState(() => {
    try {
      const at = Number(localStorage.getItem(DISMISS_KEY) || 0);
      return at > 0 && Date.now() - at < SHOW_AGAIN_AFTER_MS;
    } catch {
      return false;
    }
  });
  const [showSteps, setShowSteps] = useState(false);

  if (Capacitor.isNativePlatform() || isInstalled || dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch { /* storage unavailable */ }
  };

  const ios = isIOS();

  const handleAdd = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) dismiss();
      return;
    }
    setShowSteps((v) => !v);
  };

  return (
    <div className="mx-4 mt-3 rounded-xl border border-primary/20 bg-primary/10 p-3">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/20">
          <Smartphone className="h-5 w-5 text-primary" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">Add FastCalories Vendor to your Home screen</p>
          <p className="text-xs text-muted-foreground">Opens like an app and is always up to date.</p>
        </div>
        <Button size="sm" className="h-9 shrink-0 text-xs" onClick={handleAdd}>
          {isInstallable ? <><Plus className="mr-1 h-3.5 w-3.5" /> Add</> : 'Show me'}
        </Button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          className="flex h-9 w-9 shrink-0 items-center justify-center text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {showSteps && !isInstallable && (
        <ol className="mt-3 space-y-1.5 border-t border-primary/20 pt-3 text-xs text-foreground">
          {ios ? (
            <>
              <li>
                1. Open this page in <strong>Safari</strong>, then tap <Share className="inline h-3.5 w-3.5 align-text-bottom" /> <strong>Share</strong>.
              </li>
              <li>2. Scroll down and tap <strong>Add to Home Screen</strong>.</li>
              <li>3. Tap <strong>Add</strong>. Open FastCalories Vendor from your Home screen.</li>
            </>
          ) : (
            <>
              <li>
                1. Open this page in <strong>Chrome</strong>, then tap the menu <MoreVertical className="inline h-3.5 w-3.5 align-text-bottom" /> (top right).
              </li>
              <li>2. Tap <strong>Add to Home screen</strong> (or <strong>Install app</strong>).</li>
              <li>3. Tap <strong>Add</strong>. Open FastCalories Vendor from your Home screen.</li>
            </>
          )}
        </ol>
      )}
    </div>
  );
}
