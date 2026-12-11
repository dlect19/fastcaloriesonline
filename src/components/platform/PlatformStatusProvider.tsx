import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { AlertTriangle, Clock, Store, Wrench } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  PLATFORM_STATUS_KEY, currentOrderingBlock, formatLagosTime, parsePlatformStatus,
  type OrderingBlock, type PlatformStatus,
} from '@/lib/platformStatus';

interface PlatformStatusContextValue {
  status: PlatformStatus | null;
  /** What is pausing new orders right now (maintenance or a store closure), if anything. */
  block: OrderingBlock | null;
  /** Show the notice. */
  showNotice: () => void;
  /**
   * Call before any ordering action (opening a menu item, adding to cart,
   * checkout). Returns true when ordering is paused — the notice is shown and
   * the caller should stop.
   */
  guardOrdering: () => boolean;
}

const PlatformStatusContext = createContext<PlatformStatusContextValue>({
  status: null,
  block: null,
  showNotice: () => {},
  guardOrdering: () => false,
});

export const usePlatformStatus = () => useContext(PlatformStatusContext);

const SEEN_KEY = 'fc_platform_notice_seen';

async function fetchPlatformStatus(): Promise<PlatformStatus> {
  const { data, error } = await supabase
    .from('platform_settings')
    .select('value, updated_at')
    .eq('key', PLATFORM_STATUS_KEY)
    .maybeSingle();
  if (error) throw error;
  const status = parsePlatformStatus(data?.value ?? null);
  return { ...status, updated_at: status.updated_at ?? data?.updated_at ?? null };
}

export function PlatformStatusProvider({ children }: { children: ReactNode }) {
  const { data: status } = useQuery({
    queryKey: ['platform-status'],
    queryFn: fetchPlatformStatus,
    staleTime: 30_000,
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
    retry: 1,
  });

  // Re-evaluate time-based closures every 30s even without a refetch.
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);

  const block = useMemo(() => (status ? currentOrderingBlock(status, now) : null), [status, now]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!block) setOpen(false);
  }, [block]);

  const showNotice = useCallback(() => {
    if (block) setOpen(true);
  }, [block]);

  const guardOrdering = useCallback(() => {
    if (!block) return false;
    setOpen(true);
    return true;
  }, [block]);

  const value = useMemo(
    () => ({ status: status ?? null, block, showNotice, guardOrdering }),
    [status, block, showNotice, guardOrdering],
  );

  return (
    <PlatformStatusContext.Provider value={value}>
      {children}
      {block && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-sm rounded-2xl">
            <DialogHeader className="items-center text-center">
              <div
                className={`mb-2 flex h-14 w-14 items-center justify-center rounded-full ${
                  block.emergency ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'
                }`}
              >
                {block.kind === 'closure' ? (
                  <Store className="h-7 w-7" />
                ) : block.emergency ? (
                  <AlertTriangle className="h-7 w-7" />
                ) : (
                  <Wrench className="h-7 w-7" />
                )}
              </div>
              <DialogTitle className="text-lg">{block.title}</DialogTitle>
              <DialogDescription className="whitespace-pre-line text-sm">{block.message}</DialogDescription>
            </DialogHeader>
            {block.until && (
              <p className="flex items-center justify-center gap-1.5 rounded-lg bg-muted px-3 py-2 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                {block.kind === 'closure' ? 'Stores reopen' : 'Expected back'}{' '}
                <strong>{formatLagosTime(block.until)}</strong>
              </p>
            )}
            <p className="text-center text-xs text-muted-foreground">
              You can still browse the app. New orders are paused for now.
            </p>
            <Button className="h-11 w-full" onClick={() => setOpen(false)}>OK</Button>
          </DialogContent>
        </Dialog>
      )}
    </PlatformStatusContext.Provider>
  );
}

/** Opens the notice once per session (per notice) on the given screens. Must be inside the router. */
export function PlatformStatusAutoNotice() {
  const { pathname } = useLocation();
  const { block, showNotice } = usePlatformStatus();
  const isEntryScreen =
    pathname === '/' ||
    pathname === '/vendor/dashboard' ||
    pathname === '/vendor/orders' ||
    pathname === '/rider/dashboard' ||
    pathname === '/rider/orders';

  useEffect(() => {
    if (!block || !isEntryScreen) return;
    let seen: string | null = null;
    try { seen = sessionStorage.getItem(SEEN_KEY); } catch { /* storage unavailable */ }
    if (seen === block.signature) return;
    try { sessionStorage.setItem(SEEN_KEY, block.signature); } catch { /* storage unavailable */ }
    showNotice();
  }, [block, isEntryScreen, showNotice]);

  return null;
}

/** Slim banner for the home page while ordering is paused. Tap to see the full notice. */
export function PlatformStatusBanner() {
  const { block, showNotice } = usePlatformStatus();
  if (!block) return null;
  return (
    <button
      type="button"
      onClick={showNotice}
      className={`flex w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm ${
        block.emergency
          ? 'border-destructive/40 bg-destructive/10 text-destructive'
          : 'border-warning/40 bg-warning/10 text-foreground'
      }`}
    >
      {block.kind === 'closure' ? <Store className="h-4 w-4 shrink-0" /> : <Wrench className="h-4 w-4 shrink-0" />}
      <span className="min-w-0 flex-1">
        <strong>{block.title}.</strong> New orders are paused
        {block.until ? ` until ${formatLagosTime(block.until)}` : ''}.
      </span>
      <span className="shrink-0 text-xs underline">Details</span>
    </button>
  );
}
