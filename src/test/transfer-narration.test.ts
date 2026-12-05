import { describe, it, expect } from 'vitest';
import {
  newPayoutReference, newExpenseTransferReference, payoutReason, expenseReason,
} from '../../supabase/functions/_shared/transferNarration.ts';
import { isExpenseReference, newExpenseReference } from '../../supabase/functions/_shared/expenseTransfer.ts';
import { classifyPaystackPurpose } from '../../supabase/functions/_shared/paystackAudit.ts';

// Paystack: 16–50 chars, lowercase a-z, 0-9, "-" and "_" only.
const PAYSTACK_REF = /^[a-z0-9_-]{16,50}$/;

describe('branded transfer references', () => {
  it('payout references name FastCalories and the receiver type', () => {
    expect(newPayoutReference('vendor', 1764970000000, 0.123456)).toMatch(/^fastcalories-vendor-1764970000000-[a-z0-9]{4,6}$/);
    expect(newPayoutReference('rider')).toMatch(/^fastcalories-rider-\d{13}-[a-z0-9]{4,6}$/);
    expect(newPayoutReference('delivery_company')).toMatch(/^fastcalories-delivery-/);
    expect(newPayoutReference(undefined)).toMatch(/^fastcalories-payout-/);
  });

  it('every reference meets Paystack rules, even with edge-case randoms', () => {
    for (const r of [0, 1e-12, 0.5, 0.999999999]) {
      for (const t of ['vendor', 'rider', 'delivery_company', null]) {
        expect(newPayoutReference(t, Date.now(), r)).toMatch(PAYSTACK_REF);
      }
      expect(newExpenseTransferReference(Date.now(), r)).toMatch(PAYSTACK_REF);
    }
  });

  it('new expense references still route to the expense handler; old ones too', () => {
    const ref = newExpenseReference();
    expect(ref).toMatch(/^fastcalories-expense-/);
    expect(isExpenseReference(ref)).toBe(true);
    expect(isExpenseReference('EXP-1791287472953-wr1hbu')).toBe(true);
    expect(classifyPaystackPurpose({ eventType: 'transfer.success', reference: ref })).toBe('expense_transfer');
  });

  it('payout references are never mistaken for expenses', () => {
    for (const t of ['vendor', 'rider', 'delivery_company']) {
      const ref = newPayoutReference(t);
      expect(isExpenseReference(ref)).toBe(false);
      expect(classifyPaystackPurpose({ eventType: 'transfer.success', reference: ref })).toBe('payout_transfer');
    }
    expect(isExpenseReference('PAY-1792103271579-0zkho')).toBe(false);
  });
});

describe('bank alert narration', () => {
  it('says FastCalories and how the payout happened', () => {
    expect(payoutReason({ userType: 'vendor', payoutOption: 'instant' })).toBe('FastCalories vendor withdrawal');
    expect(payoutReason({ userType: 'rider', payoutOption: 'weekly' })).toBe('FastCalories rider weekly payout');
    expect(payoutReason({ userType: 'vendor', sentByAdmin: true })).toBe('FastCalories vendor payout (by admin)');
    expect(payoutReason({ userType: 'delivery_company' })).toBe('FastCalories delivery partner withdrawal');
  });

  it('expense narration names FastCalories and stays short', () => {
    expect(expenseReason('Office internet')).toBe('FastCalories expense: Office internet');
    expect(expenseReason('')).toBe('FastCalories expense');
    const long = expenseReason('x'.repeat(300));
    expect(long.length).toBeLessThanOrEqual(100);
    expect(long.startsWith('FastCalories expense: ')).toBe(true);
  });
});
