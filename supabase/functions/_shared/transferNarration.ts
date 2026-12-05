// Branded references and narrations for every money-out transfer we send through
// Paystack (rider/vendor/delivery payouts and company expenses), so the receiver's
// bank alert shows the money came from FastCalories.
//
// Paystack transfer references: 16–50 chars, lowercase a-z, 0-9, "-" and "_" only.
// The `reason` field is shown in the narration of the receiver's credit alert
// (banks may shorten it, so "FastCalories" always comes first).

const MAX_REASON_LENGTH = 100;

const PAYOUT_SLUGS: Record<string, string> = {
  vendor: "vendor",
  rider: "rider",
  delivery_company: "delivery",
};

const PAYOUT_LABELS: Record<string, string> = {
  vendor: "vendor",
  rider: "rider",
  delivery_company: "delivery partner",
};

const randomPart = (rand: number) => {
  const s = rand.toString(36).replace(/[^a-z0-9]/g, "").substring(2, 8);
  return s.length >= 4 ? s : (s + "0000").substring(0, 4);
};

/** e.g. "fastcalories-vendor-1764970000000-k3j9x2" (always lowercase, ≤ 50 chars). */
export function newPayoutReference(userType: string | null | undefined, now = Date.now(), rand = Math.random()): string {
  const slug = PAYOUT_SLUGS[String(userType ?? "").toLowerCase()] ?? "payout";
  return `fastcalories-${slug}-${now}-${randomPart(rand)}`;
}

/** e.g. "fastcalories-expense-1764970000000-k3j9x2". */
export function newExpenseTransferReference(now = Date.now(), rand = Math.random()): string {
  return `fastcalories-expense-${now}-${randomPart(rand)}`;
}

export interface PayoutReasonInput {
  userType: string | null | undefined;
  /** payout_requests.payout_option: instant | daily | weekly | monthly */
  payoutOption?: string | null;
  /** True when an admin sent the payout directly (not a withdrawal the user requested). */
  sentByAdmin?: boolean;
}

/**
 * Narration for a payout:
 *   - "FastCalories vendor withdrawal"         (user requested, instant)
 *   - "FastCalories rider weekly payout"       (scheduled payout)
 *   - "FastCalories vendor payout (by admin)"  (manual admin payout)
 */
export function payoutReason({ userType, payoutOption, sentByAdmin }: PayoutReasonInput): string {
  const label = PAYOUT_LABELS[String(userType ?? "").toLowerCase()] ?? "partner";
  if (sentByAdmin) return `FastCalories ${label} payout (by admin)`;
  const option = String(payoutOption ?? "").toLowerCase();
  if (option === "daily" || option === "weekly" || option === "monthly") {
    return `FastCalories ${label} ${option} payout`;
  }
  return `FastCalories ${label} withdrawal`;
}

/** Narration for an approved expense requisition, e.g. "FastCalories expense: Office internet". */
export function expenseReason(title: string | null | undefined): string {
  const clean = String(title ?? "").replace(/\s+/g, " ").trim();
  const text = clean ? `FastCalories expense: ${clean}` : "FastCalories expense";
  return text.length > MAX_REASON_LENGTH ? `${text.substring(0, MAX_REASON_LENGTH - 1).trimEnd()}…` : text;
}
