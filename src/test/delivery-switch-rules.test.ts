import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  appendSwitch, customerSwitchAllowed, deliveryFeeForOrder, nextSwitchSeq, readSwitchHistory,
  restoredAddressText, switchChargeReference, switchRefundReference, type SwitchRecord,
} from '../../supabase/functions/_shared/deliverySwitch.ts';

const rec = (p: Partial<SwitchRecord>): SwitchRecord => ({
  seq: 1, at: '2026-12-10T10:00:00Z', from: 'delivery', to: 'self_pickup', by: 'customer', amount: 1245, ...p,
});

describe('delivery ↔ carryout switch rules', () => {
  it('customers get one change per order (including older orders found via wallet entries)', () => {
    expect(customerSwitchAllowed([], 0)).toBe(true);
    expect(customerSwitchAllowed([rec({})], 0)).toBe(false);
    expect(customerSwitchAllowed([], 1)).toBe(false); // legacy SDT- wallet entry
    expect(customerSwitchAllowed([rec({ by: 'admin' })], 0)).toBe(true); // admin changes don't use it up
  });

  it('each switch gets a new wallet reference, so a refund is never skipped', () => {
    const h1 = [rec({ seq: 1 })];
    const h2 = [...h1, rec({ seq: 2, from: 'self_pickup', to: 'delivery', by: 'admin' })];
    expect(nextSwitchSeq([], 0)).toBe(1);
    expect(nextSwitchSeq(h1, 0)).toBe(2);
    expect(nextSwitchSeq(h2, 0)).toBe(3);
    expect(nextSwitchSeq([], 2)).toBe(3); // older order with two SDT entries
    const refs = new Set([1, 2, 3].map((n) => switchRefundReference('o1', n)));
    expect(refs.size).toBe(3);
    expect(switchRefundReference('o1', 1)).not.toBe('SDT-REFUND-o1'); // never collides with old refs
    expect(switchChargeReference('o1', 2)).toBe('SDT-CHARGE-o1-2');
  });

  it('switching back to delivery charges the quote plus extra packs, like checkout', () => {
    expect(deliveryFeeForOrder(1045, 0)).toBe(1045);
    expect(deliveryFeeForOrder(570, '200')).toBe(770);
    expect(deliveryFeeForOrder(570, null)).toBe(570);
    expect(deliveryFeeForOrder(570, -50)).toBe(570);
  });

  it('keeps history on the pricing meta without losing other keys, and restores the address', () => {
    const meta = appendSwitch({ time_period: 'afternoon' }, rec({ previous_address_text: '12 Allen Avenue, Ikeja' }));
    expect(meta.time_period).toBe('afternoon');
    const hist = readSwitchHistory(meta);
    expect(hist).toHaveLength(1);
    expect(restoredAddressText(hist, 'Carryout at vendor')).toBe('12 Allen Avenue, Ikeja');
    expect(restoredAddressText([], 'Carryout at vendor')).toBe('Delivery address');
    expect(readSwitchHistory(null)).toEqual([]);
    expect(readSwitchHistory([1, 2])).toEqual([]);
  });

  it('the edge function never charges the flat base fee any more', () => {
    const src = readFileSync('supabase/functions/switch-delivery-type/index.ts', 'utf8');
    expect(src).not.toMatch(/base_delivery_fee/);
    expect(src).toMatch(/quoteDeliveryFee\(/);
    expect(src).toMatch(/customerSwitchAllowed\(/);
    expect(src).toMatch(/switchRefundReference\(orderId, seq\)/);
    expect(src).toMatch(/switchChargeReference\(orderId, seq\)/);
    expect(src).not.toMatch(/`SDT-(REFUND|CHARGE)-\$\{orderId\}`/);
    // Previews never send newDeliveryType, so an old deployed function can't switch on preview.
    const ui = readFileSync('src/components/order/DeliveryTypeSwitcher.tsx', 'utf8');
    expect(ui).toMatch(/previewDeliveryType: newType/);
    expect(ui).not.toMatch(/newDeliveryType: newType, preview/);
  });
});
