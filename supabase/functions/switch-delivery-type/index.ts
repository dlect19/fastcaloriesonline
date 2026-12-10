import { createClient } from "npm:@supabase/supabase-js@2";
import { loadPricingSettings, quoteDeliveryFee } from "../_shared/delivery-pricing.ts";
import {
  appendSwitch, customerSwitchAllowed, deliveryFeeForOrder, nextSwitchSeq, readSwitchHistory,
  restoredAddressText, switchChargeReference, switchRefundReference,
  type DeliveryType, type SwitchRecord,
} from "../_shared/deliverySwitch.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

class UserError extends Error {}

/**
 * Switch a placed order between delivery and carryout.
 *
 * - delivery → carryout: the order's delivery fee is refunded to the wallet.
 * - carryout → delivery: the delivery fee is re-priced by the same server quote
 *   as checkout (store location → order address, surge, extra packs), never a
 *   flat base fee.
 * - Customers may change the option once per order; admins any number of times.
 * - Every switch has its own wallet reference, and the order change is undone if
 *   the wallet step fails, so a refund or charge can never be silently skipped.
 * - `previewDeliveryType` (instead of `newDeliveryType`) returns the amount without
 *   changing anything (for the UI).
 */
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return json({ success: false, message: "Unauthorized - no auth header" }, 401);
    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authErr } = await supabase.auth.getUser(token);
    if (authErr || !user) return json({ success: false, message: "Unauthorized - invalid token" }, 401);

    const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
    const isAdmin = !!roles?.some((r: { role: string }) => r.role === "admin");

    const body = await req.json();
    const orderId: string | undefined = body?.orderId;
    // Previews use their own field (`previewDeliveryType`) so an older deployed
    // version of this function rejects them as invalid instead of switching.
    const preview = typeof body?.previewDeliveryType === "string";
    const newDeliveryType: DeliveryType | undefined = preview ? body.previewDeliveryType : body?.newDeliveryType;
    if (!orderId || !newDeliveryType || !["delivery", "self_pickup"].includes(newDeliveryType)) {
      throw new UserError("Invalid parameters");
    }

    const { data: order, error: orderErr } = await supabase.from("orders").select("*").eq("id", orderId).single();
    if (orderErr || !order) throw new UserError("Order not found");

    const isOrderOwner = order.user_id === user.id;
    if (!isAdmin && !isOrderOwner) throw new UserError("Access denied - not admin or order owner");
    const actor: "customer" | "admin" = isAdmin ? "admin" : "customer";

    if (!isAdmin && order.rider_id && order.delivery_type !== "self_pickup") {
      throw new UserError("Cannot switch - a rider is already assigned to this order");
    }
    if (order.status === "delivered" || order.status === "cancelled") {
      throw new UserError("Cannot change delivery type on completed/cancelled orders");
    }

    const currentType: DeliveryType = order.delivery_type === "self_pickup" ? "self_pickup" : "delivery";
    if (currentType === newDeliveryType) {
      return json({ success: true, message: "No change needed", amount: 0, allowed: true });
    }

    // Earlier switches: recorded history, plus wallet entries for older orders.
    const history = readSwitchHistory(order.delivery_pricing_meta);
    const { count: legacyCount } = await supabase
      .from("wallet_transactions")
      .select("id", { count: "exact", head: true })
      .eq("order_id", orderId)
      .like("reference", "SDT-%");
    const legacyWalletSwitches = history.length > 0 ? 0 : (legacyCount ?? 0);

    if (!isAdmin && !customerSwitchAllowed(history, legacyWalletSwitches)) {
      const message = "You've already changed the delivery option for this order once. Please contact support if you need to change it again.";
      if (preview) return json({ success: true, allowed: false, message });
      throw new UserError(message);
    }

    const seq = nextSwitchSeq(history, legacyWalletSwitches);
    const isTest = order.environment === "development";
    const environment = isTest ? "development" : "production";
    const isPaid = order.payment_status === "paid";
    const currentFee = Number(order.delivery_fee) || 0;
    const now = new Date().toISOString();

    const { data: customerWallet } = await supabase
      .from("wallets")
      .select("id, balance, test_balance")
      .eq("user_id", order.user_id)
      .eq("wallet_type", "customer")
      .maybeSingle();

    // Only change the order if its delivery type is still what we read (guards double taps).
    // Older orders may have no delivery_type stored, which means delivery.
    const claimQuery = (q: any) => order.delivery_type == null ? q.is("delivery_type", null) : q.eq("delivery_type", order.delivery_type);

    // Undo the order change if a wallet step fails (only if nobody changed it since).
    const revertOrder = async () => {
      await supabase.from("orders").update({
        delivery_type: order.delivery_type,
        delivery_fee: order.delivery_fee,
        total: order.total,
        delivery_address_text: order.delivery_address_text,
        delivery_distance_km: order.delivery_distance_km,
        delivery_pricing_source: order.delivery_pricing_source,
        delivery_pricing_meta: order.delivery_pricing_meta,
        rider_id: order.rider_id,
      }).eq("id", orderId).eq("delivery_type", newDeliveryType);
    };

    if (newDeliveryType === "self_pickup") {
      // ---------------- delivery → carryout: refund the delivery fee ----------------
      if (preview) {
        return json({ success: true, allowed: true, amount: currentFee, refund: isPaid && currentFee > 0 });
      }

      const record: SwitchRecord = {
        seq, at: now, from: "delivery", to: "self_pickup", by: actor, amount: currentFee,
        previous_address_text: order.delivery_address_text ?? null,
      };
      const newTotal = Number(order.total) - currentFee;

      // Claim the change first; a concurrent request finds the order already switched.
      const { data: claimed, error: updateErr } = await claimQuery(supabase.from("orders").update({
        delivery_type: "self_pickup",
        delivery_fee: 0,
        total: newTotal,
        delivery_address_text: "Carryout at vendor",
        rider_id: null,
        delivery_pricing_meta: appendSwitch(order.delivery_pricing_meta, record),
      }).eq("id", orderId)).select("id");
      if (updateErr) throw updateErr;
      if (!claimed?.length) throw new UserError("This order was just updated. Please refresh and try again.");

      if (isPaid && currentFee > 0) {
        if (!customerWallet) {
          await revertOrder();
          throw new UserError("We couldn't find your wallet to refund the delivery fee. Please contact support.");
        }
        const { error: walletErr } = await supabase.rpc("post_wallet_entry", {
          p_wallet_id: customerWallet.id,
          p_wallet_type: "customer",
          p_transaction_type: "credit",
          p_category: "admin_credit",
          p_amount: currentFee,
          p_reference: switchRefundReference(orderId, seq),
          p_environment: environment,
          p_order_id: orderId,
          p_notes: `Delivery fee refund - order #${order.order_number} switched to carryout by ${actor}`,
          p_metadata: { source: "switch-delivery-type", direction: "to_carryout", seq },
        });
        if (walletErr) {
          console.error("Wallet credit error:", walletErr);
          await revertOrder();
          throw new UserError("Failed to refund the delivery fee. Your order was not changed. Please try again.");
        }
      }

      return json({
        success: true,
        message: isPaid && currentFee > 0
          ? `Switched to carryout. ₦${currentFee.toLocaleString()} delivery fee refunded to your wallet.`
          : "Switched to carryout.",
        refundedAmount: isPaid ? currentFee : 0,
        newTotal,
      });
    }

    // ---------------- carryout → delivery: price it like checkout ----------------
    const destLat = order.delivery_latitude == null ? NaN : Number(order.delivery_latitude);
    const destLng = order.delivery_longitude == null ? NaN : Number(order.delivery_longitude);
    if (!Number.isFinite(destLat) || !Number.isFinite(destLng)) {
      throw new UserError("This order has no delivery address, so delivery can't be priced. Please contact support to switch to delivery.");
    }

    // Trusted store location — branch first, then the parent store (same as quote-delivery-fee).
    let originLat: number | null = null;
    let originLng: number | null = null;
    if (order.outlet_id) {
      const { data: outlet } = await supabase
        .from("vendor_outlets").select("latitude, longitude").eq("id", order.outlet_id).maybeSingle();
      if (outlet?.latitude != null && outlet?.longitude != null) {
        originLat = Number(outlet.latitude); originLng = Number(outlet.longitude);
      }
    }
    if (originLat === null && order.vendor_id) {
      const { data: vendor } = await supabase
        .from("vendors").select("latitude, longitude").eq("id", order.vendor_id).maybeSingle();
      if (vendor?.latitude != null && vendor?.longitude != null) {
        originLat = Number(vendor.latitude); originLng = Number(vendor.longitude);
      }
    }
    if (originLat === null || originLng === null) {
      throw new UserError("This store hasn't set its location, so delivery can't be priced. Please contact support.");
    }

    const settings = await loadPricingSettings(supabase);
    const quote = await quoteDeliveryFee(supabase, {
      originLat, originLng, destLat, destLng,
      vendorId: order.vendor_id, customerAddressId: order.delivery_address_id ?? null,
      callerFn: "switch-delivery-type",
    }, settings);
    if (!quote.ok) throw new UserError(quote.message);
    if (quote.outOfRange) {
      throw new UserError(`This address is outside the delivery range (${quote.maxDistanceKm} km), so this order can't be switched to delivery.`);
    }

    const newFee = deliveryFeeForOrder(quote.deliveryFee, order.extra_package_fee);
    const walletBalance = isTest ? Number(customerWallet?.test_balance || 0) : Number(customerWallet?.balance || 0);
    const insufficient = isPaid && walletBalance < newFee;

    if (preview) {
      return json({
        success: true, allowed: true, amount: newFee, distanceKm: quote.distanceKm,
        walletBalance, insufficient,
      });
    }

    if (insufficient || (isPaid && !customerWallet)) {
      return json({
        success: false,
        message: `Insufficient wallet balance. Delivery to this address costs ₦${newFee.toLocaleString()} but your wallet has ₦${walletBalance.toLocaleString()}.`,
        requiredAmount: newFee,
        currentBalance: walletBalance,
      }, 400);
    }

    const record: SwitchRecord = { seq, at: now, from: "self_pickup", to: "delivery", by: actor, amount: newFee };
    const newTotal = Number(order.total) + newFee;

    const { data: claimed, error: updateErr } = await claimQuery(supabase.from("orders").update({
      delivery_type: "delivery",
      delivery_fee: newFee,
      total: newTotal,
      delivery_address_text: restoredAddressText(history, order.delivery_address_text),
      delivery_distance_km: quote.distanceKm,
      delivery_pricing_source: quote.source,
      delivery_pricing_meta: appendSwitch(order.delivery_pricing_meta, record),
    }).eq("id", orderId)).select("id");
    if (updateErr) throw updateErr;
    if (!claimed?.length) throw new UserError("This order was just updated. Please refresh and try again.");

    if (isPaid && newFee > 0) {
      const { error: walletErr } = await supabase.rpc("post_wallet_entry", {
        p_wallet_id: customerWallet!.id,
        p_wallet_type: "customer",
        p_transaction_type: "debit",
        p_category: "admin_debit",
        p_amount: newFee,
        p_reference: switchChargeReference(orderId, seq),
        p_environment: environment,
        p_order_id: orderId,
        p_notes: `Delivery fee charge - order #${order.order_number} switched to delivery by ${actor}`,
        p_metadata: { source: "switch-delivery-type", direction: "to_delivery", seq, pricing_source: quote.source },
      });
      if (walletErr) {
        console.error("Wallet debit error:", walletErr);
        await revertOrder();
        throw new UserError("Failed to charge the delivery fee. Your order was not changed. Please try again.");
      }
    }

    return json({
      success: true,
      message: isPaid
        ? `Switched to delivery. ₦${newFee.toLocaleString()} delivery fee charged from your wallet.`
        : `Switched to delivery. Delivery fee: ₦${newFee.toLocaleString()}.`,
      chargedAmount: isPaid ? newFee : 0,
      newTotal,
    });
  } catch (err: any) {
    console.error("switch-delivery-type error:", err);
    const message = err instanceof UserError ? err.message : (err?.message || "Something went wrong. Please try again.");
    return json({ success: false, message }, message.includes("Unauthorized") ? 401 : 400);
  }
});
