import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Truck, Store, Phone, Wallet, ArrowRightLeft, Info } from 'lucide-react';

interface DeliveryTypeSwitcherProps {
  order: any;
  onSwitched: () => void;
}

interface SwitchPreview {
  allowed: boolean;
  amount?: number;
  insufficient?: boolean;
  walletBalance?: number;
  message?: string;
}

/**
 * Lets a customer change a placed order between delivery and carryout.
 * The server decides the price (switching back to delivery is quoted exactly
 * like checkout, not a flat fee) and allows one change per order; this card
 * only shows the server's preview and asks for confirmation.
 */
export function DeliveryTypeSwitcher({ order, onSwitched }: DeliveryTypeSwitcherProps) {
  const { toast } = useToast();
  const [switching, setSwitching] = useState(false);
  const [preview, setPreview] = useState<SwitchPreview | null>(null);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [loadingPreview, setLoadingPreview] = useState(false);

  const isDelivery = order.delivery_type !== 'self_pickup';
  const hasRider = !!order.rider_id;
  const isCancelled = order.status === 'cancelled';
  const isDelivered = order.status === 'delivered';
  const isPaid = order.payment_status === 'paid';
  const hidden = isCancelled || isDelivered || (isDelivery && hasRider);
  const newType = isDelivery ? 'self_pickup' : 'delivery';

  const loadPreview = useCallback(async () => {
    setLoadingPreview(true);
    setPreviewError(null);
    try {
      const { data, error } = await supabase.functions.invoke('switch-delivery-type', {
        // previewDeliveryType (not newDeliveryType) so it can never trigger a real switch.
        body: { orderId: order.id, previewDeliveryType: newType },
      });
      if (error || !data?.success) {
        setPreview(null);
        setPreviewError(data?.message || "We couldn't check the price for this change right now.");
        return;
      }
      setPreview({
        allowed: data.allowed !== false,
        amount: typeof data.amount === 'number' ? data.amount : undefined,
        insufficient: !!data.insufficient,
        walletBalance: typeof data.walletBalance === 'number' ? data.walletBalance : undefined,
        message: data.message,
      });
    } catch {
      setPreview(null);
      setPreviewError("We couldn't check the price for this change right now.");
    } finally {
      setLoadingPreview(false);
    }
  }, [order.id, newType]);

  useEffect(() => {
    if (!hidden) loadPreview();
  }, [hidden, loadPreview, order.delivery_type, order.delivery_fee]);

  if (hidden) return null;

  const handleSwitch = async () => {
    if (switching) return;
    setSwitching(true);
    try {
      const { data, error } = await supabase.functions.invoke('switch-delivery-type', {
        body: { orderId: order.id, newDeliveryType: newType },
      });
      if (error || !data?.success) {
        throw new Error(data?.message || error?.message || 'Failed to switch delivery type');
      }
      toast({
        title: isDelivery ? '✅ Switched to Carryout' : '✅ Switched to Delivery',
        description: data.message,
      });
      onSwitched();
    } catch (err: any) {
      toast({ title: 'Switch Failed', description: err.message, variant: 'destructive' });
      loadPreview();
    } finally {
      setSwitching(false);
    }
  };

  const amount = preview?.amount ?? 0;
  const notAllowed = preview?.allowed === false;
  const insufficient = !isDelivery && !!preview?.insufficient;
  const canSwitch = !!preview && !notAllowed && !insufficient && !loadingPreview;

  return (
    <Card className="border-primary/20">
      <CardContent className="py-4 space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium">
          <ArrowRightLeft className="w-4 h-4 text-primary" />
          Change Delivery Option
        </div>

        {loadingPreview ? (
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Checking the price...
          </p>
        ) : previewError ? (
          <Alert className="border-destructive/30 bg-destructive/5">
            <Info className="w-4 h-4 text-destructive" />
            <AlertDescription className="text-xs">{previewError}</AlertDescription>
          </Alert>
        ) : notAllowed ? (
          <Alert>
            <Info className="w-4 h-4" />
            <AlertDescription className="text-xs">{preview?.message}</AlertDescription>
          </Alert>
        ) : isDelivery ? (
          <p className="text-xs text-muted-foreground">
            {isPaid && amount > 0
              ? <>Switch to carryout and get ₦{amount.toLocaleString()} delivery fee refunded to your wallet. </>
              : <>Switch to carryout and pick up your order from the store. </>}
            You can change the delivery option once per order.
          </p>
        ) : insufficient ? (
          <Alert className="border-destructive/30 bg-destructive/5">
            <Wallet className="w-4 h-4 text-destructive" />
            <AlertDescription className="text-xs">
              Delivery to your address costs ₦{amount.toLocaleString()}. Your wallet balance is
              ₦{(preview?.walletBalance || 0).toLocaleString()}. Please fund your wallet first.
            </AlertDescription>
          </Alert>
        ) : (
          <p className="text-xs text-muted-foreground">
            Switch to delivery for ₦{amount.toLocaleString()}{isPaid ? ' (charged from your wallet)' : ''}.
            You can change the delivery option once per order.
          </p>
        )}

        {!notAllowed && (
          <Button
            onClick={handleSwitch}
            disabled={switching || !canSwitch}
            variant="outline"
            className="w-full"
            size="sm"
          >
            {switching ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : isDelivery ? (
              <Store className="w-4 h-4 mr-2" />
            ) : (
              <Truck className="w-4 h-4 mr-2" />
            )}
            {isDelivery ? 'Switch to Carryout' : 'Switch to Delivery'}
          </Button>
        )}

        {/* After switching to delivery, the customer may need to call the vendor for a rider */}
        {!isDelivery && canSwitch && order.vendors?.phone && (
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 space-y-1.5">
            <p className="text-xs font-medium text-foreground">
              After switching, call the vendor to request a rider:
            </p>
            <a href={`tel:${order.vendors.phone}`} className="flex items-center gap-2 text-primary text-sm font-semibold">
              <Phone className="w-4 h-4" />
              {order.vendors.phone}
            </a>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
