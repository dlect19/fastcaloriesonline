import { ReactNode, useCallback, useState, useEffect, useRef } from 'react';
import { VendorSidebar } from '@/components/vendor/VendorSidebar';
import { VendorBottomNav } from '@/components/vendor/VendorBottomNav';
import { VendorMobileHeader } from '@/components/vendor/VendorMobileHeader';
import { AddOutletDialog } from '@/components/vendor/AddOutletDialog';
import { OutletProvider, useOutletContext } from '@/hooks/useOutletContext';
import { VendorPermission } from '@/hooks/useVendorPermissions';
import { useIsMobile } from '@/hooks/use-mobile';
import { useRepeatingNotificationSound } from '@/hooks/useRepeatingNotificationSound';
import { SoundEnableBanner } from '@/components/shared/SoundEnableBanner';
import { useCapacitorPush } from '@/hooks/useCapacitorPush';
import { useFreshActionable } from '@/hooks/useFreshActionable';
import { claimSoundEvent, soundKey } from '@/lib/orderSoundGate';
import { IncomingOrderCall } from '@/components/vendor/IncomingOrderCall';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { VendorInstallTip, useVendorManifest } from '@/components/vendor/VendorInstallTip';

interface VendorLayoutProps {
  children: ReactNode;
  vendorName?: string;
  vendorId?: string;
  permissions?: VendorPermission[];
  onOutletChange?: (outletId: string | null) => void;
}

function VendorLayoutContent({ children, vendorName, vendorId, permissions, onOutletChange }: VendorLayoutProps) {
  const { setSelectedOutletId, selectedOutlet } = useOutletContext();
  const isMobile = useIsMobile();
  useVendorManifest(); // Home-screen icon opens the vendor dashboard
  const [addOutletOpen, setAddOutletOpen] = useState(false);
  const [newOrderCount, setNewOrderCount] = useState(0);
  const [resolvedVendorId, setResolvedVendorId] = useState<string | null>(vendorId || null);
  const [callData, setCallData] = useState<{ orderNumber?: string; orderTotal?: string; orderId?: string } | null>(null);
  const { playOnce, startRepeating, stopRepeating, isPlaying, soundEnabled, isBlocked, setSoundEnabled, unlock } = useRepeatingNotificationSound({
    intervalMs: 8000,
    storageKey: 'vendor-notification-sound',
  });
  useCapacitorPush();

  // Listen for CALL-type push notifications (Capacitor native + PWA service worker)
  // Only trigger sound/call UI if the notification's outlet matches the currently selected outlet
  useEffect(() => {
    let nativeCleanup: (() => void) | undefined;
    const currentOutletId = selectedOutlet?.id;

    // Native Capacitor listener
    const setupNative = async () => {
      try {
        const { Capacitor } = await import('@capacitor/core');
        if (!Capacitor.isNativePlatform()) return;
        const { PushNotifications } = await import('@capacitor/push-notifications');
        const listener = await PushNotifications.addListener('pushNotificationReceived', (notification) => {
          const data = notification.data;
          if (data?.type === 'CALL') {
            // Skip if order is for a different outlet
            if (currentOutletId && data.outlet_id && data.outlet_id !== currentOutletId) return;
            setCallData({
              orderNumber: data.order_number,
              orderTotal: data.order_total,
              orderId: data.order_id,
            });
            if (claimSoundEvent(soundKey('vendor', 'actionable', data.order_id))) startRepeating();
          }
        });
        nativeCleanup = () => listener.remove();
      } catch {
        // Not in Capacitor environment
      }
    };
    setupNative();

    // PWA service worker message listener
    const handleSwMessage = (event: MessageEvent) => {
      if (event.data?.type === 'INCOMING_ORDER_CALL') {
        const d = event.data.data;
        // Skip if order is for a different outlet
        if (currentOutletId && d?.outlet_id && d.outlet_id !== currentOutletId) return;
        setCallData({
          orderNumber: d?.order_number,
          orderTotal: d?.order_total,
          orderId: d?.order_id,
        });
        if (claimSoundEvent(soundKey('vendor', 'actionable', d?.order_id))) startRepeating();
      }
    };
    navigator.serviceWorker?.addEventListener('message', handleSwMessage);

    return () => {
      nativeCleanup?.();
      navigator.serviceWorker?.removeEventListener('message', handleSwMessage);
    };
  }, [startRepeating, selectedOutlet?.id]);

  const handleOutletChange = useCallback((outletId: string | null) => {
    if (outletId) setSelectedOutletId(outletId);
    onOutletChange?.(outletId);
  }, [onOutletChange, setSelectedOutletId]);

  // Resolve vendor ID
  useEffect(() => {
    if (vendorId) { setResolvedVendorId(vendorId); return; }
    const resolve = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data: vendor } = await supabase.from('vendors').select('id').eq('user_id', user.id).maybeSingle();
      if (vendor) { setResolvedVendorId(vendor.id); return; }
      const { data: staff } = await supabase.from('vendor_staff').select('vendor_id').eq('user_id', user.id).eq('is_active', true).maybeSingle();
      if (staff) setResolvedVendorId(staff.vendor_id);
    };
    resolve();
  }, [vendorId]);

  // Single authoritative vendor order-sound source. Existing actionable
  // orders on open are a silent baseline; only newly actionable (paid or cash,
  // non-POS, this outlet) orders ring, once per order per device.
  const [actionableIds, setActionableIds] = useState<string[] | null>(null);
  const outletScope = resolvedVendorId && selectedOutlet?.id ? `vendor:${resolvedVendorId}:${selectedOutlet.id}` : null;
  const { freshCount } = useFreshActionable(outletScope, 'vendor', actionableIds);

  useEffect(() => {
    setActionableIds(null);
    if (!resolvedVendorId || !selectedOutlet?.id) { setNewOrderCount(0); stopRepeating(); return; }
    const outletId = selectedOutlet.id;
    let cancelled = false;
    const fetchActionable = async () => {
      const { data, error } = await supabase.from('orders')
        .select('id, status, channel, payment_status, payment_method')
        .eq('vendor_id', resolvedVendorId).eq('outlet_id', outletId).in('status', ['pending', 'confirmed'])
        .limit(200);
      if (cancelled || error) return;
      const rows = data || [];
      const ids = rows.filter((o: any) => (o.channel || 'online') !== 'pos'
        && (o.payment_status === 'paid' || o.payment_method === 'cash')).map((o: any) => o.id);
      setNewOrderCount(ids.length);
      setActionableIds(ids);
    };
    fetchActionable();
    const channel = supabase.channel(`vendor-layout-orders-${outletId}`).on('postgres_changes', { event: '*', schema: 'public', table: 'orders', filter: `outlet_id=eq.${outletId}` }, () => fetchActionable()).subscribe();
    const onVisible = () => { if (document.visibilityState === 'visible') fetchActionable(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => { cancelled = true; supabase.removeChannel(channel); document.removeEventListener('visibilitychange', onVisible); };
  }, [resolvedVendorId, selectedOutlet?.id, stopRepeating]);

  const prevFreshRef = useRef(0);
  useEffect(() => {
    if (freshCount > prevFreshRef.current) {
      startRepeating();
      toast.success('🔔 New Order!', {
        description: 'A new paid order has come in. Check your orders page.',
        duration: 8000,
      });
    } else if (freshCount === 0 && !callData) {
      stopRepeating();
    }
    prevFreshRef.current = freshCount;
  }, [freshCount, callData, startRepeating, stopRepeating]);

  return (
    <div className="min-h-screen bg-background">
      <IncomingOrderCall
        visible={!!callData}
        orderNumber={callData?.orderNumber}
        orderTotal={callData?.orderTotal}
        orderId={callData?.orderId}
        onAccept={() => { setCallData(null); stopRepeating(); }}
        onDismiss={() => { setCallData(null); stopRepeating(); }}
      />
      {/* Desktop: full sidebar */}
      {!isMobile && (
        <VendorSidebar
          vendorName={vendorName}
          vendorId={vendorId}
          permissions={permissions}
          onOutletChange={handleOutletChange}
        />
      )}

      {/* Mobile: compact header + bottom nav */}
      {isMobile && (
        <>
          <VendorMobileHeader
            vendorName={vendorName}
            vendorId={resolvedVendorId}
            onOutletChange={handleOutletChange}
            onAddOutlet={() => setAddOutletOpen(true)}
          />
          <VendorBottomNav orderCount={newOrderCount} />
        </>
      )}

      <main className={isMobile ? 'pt-24 pb-20 px-2' : 'lg:ml-64 pt-0'}>
        {/* The old downloadable vendor app (Mar 2026) is paused; vendors add the
            always-current web portal to their Home screen instead. */}
        <VendorInstallTip />
        <SoundEnableBanner
          soundEnabled={soundEnabled}
          isBlocked={isBlocked}
          onToggleSound={setSoundEnabled}
          onUnlock={unlock}
          onTestSound={playOnce}
        />
        {children}
      </main>

      {resolvedVendorId && (
        <AddOutletDialog open={addOutletOpen} onOpenChange={setAddOutletOpen} vendorId={resolvedVendorId} />
      )}
    </div>
  );
}

export function VendorLayout({ children, vendorName, vendorId, permissions, onOutletChange }: VendorLayoutProps) {
  return (
    <OutletProvider vendorId={vendorId || null} onOutletChange={onOutletChange}>
      <VendorLayoutContent vendorName={vendorName} vendorId={vendorId} permissions={permissions} onOutletChange={onOutletChange}>
        {children}
      </VendorLayoutContent>
    </OutletProvider>
  );
}
