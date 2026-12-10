// Rules for switching a placed order between delivery and carryout
// (used by the switch-delivery-type edge function; pure, no I/O).
//
// Abuse this prevents: a customer switched delivery → carryout (full delivery
// fee refunded) → delivery (only the flat base fee charged), paying less for the
// same delivery. Switching back to delivery is now priced by the same server
// quote as checkout, customers may change the option once per order, and every
// switch uses its own wallet reference so a refund can never be skipped.

export type DeliveryType = "delivery" | "self_pickup";

export interface SwitchRecord {
  seq: number;
  at: string;
  from: DeliveryType;
  to: DeliveryType;
  by: "customer" | "admin";
  amount: number;
  previous_address_text?: string | null;
}

/** Switch history kept on orders.delivery_pricing_meta.delivery_type_switches. */
export function readSwitchHistory(meta: unknown): SwitchRecord[] {
  if (!meta || typeof meta !== "object" || Array.isArray(meta)) return [];
  const list = (meta as Record<string, unknown>).delivery_type_switches;
  return Array.isArray(list) ? (list as SwitchRecord[]) : [];
}

export function appendSwitch(meta: unknown, record: SwitchRecord): Record<string, unknown> {
  const base = meta && typeof meta === "object" && !Array.isArray(meta) ? { ...(meta as Record<string, unknown>) } : {};
  base.delivery_type_switches = [...readSwitchHistory(meta), record];
  return base;
}

/**
 * Customers may change the delivery option once per order. Older orders have
 * no history, so earlier switches are also detected from their wallet entries
 * (references starting "SDT-").
 */
export function customerSwitchAllowed(history: SwitchRecord[], legacyWalletSwitches: number): boolean {
  const customerSwitches = history.filter((h) => h.by === "customer").length;
  return customerSwitches === 0 && legacyWalletSwitches === 0;
}

/** Sequence number for the next switch; never reuses an earlier wallet reference. */
export function nextSwitchSeq(history: SwitchRecord[], legacyWalletSwitches: number): number {
  const maxSeq = history.reduce((m, h) => Math.max(m, Number(h.seq) || 0), 0);
  return Math.max(maxSeq, history.length, legacyWalletSwitches) + 1;
}

export function switchRefundReference(orderId: string, seq: number): string {
  return `SDT-REFUND-${orderId}-${seq}`;
}

export function switchChargeReference(orderId: string, seq: number): string {
  return `SDT-CHARGE-${orderId}-${seq}`;
}

/** Same rule as checkout: delivery fee = server quote + the order's extra-pack fee. */
export function deliveryFeeForOrder(quotedFee: number, extraPackageFee: unknown): number {
  const extra = Number(extraPackageFee) || 0;
  return Math.round((Number(quotedFee) || 0) + Math.max(0, extra));
}

/** Address text to restore when switching back to delivery. */
export function restoredAddressText(history: SwitchRecord[], current: string | null | undefined): string {
  for (let i = history.length - 1; i >= 0; i--) {
    const h = history[i];
    if (h.to === "self_pickup" && h.previous_address_text && !/^carryout at /i.test(h.previous_address_text)) {
      return h.previous_address_text;
    }
  }
  return current && !/^carryout at /i.test(current) ? current : "Delivery address";
}
