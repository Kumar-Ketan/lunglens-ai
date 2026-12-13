import { afterEach, expect, it, vi } from "vitest";
import { verifyAndConfirmConsultation } from "./razorpay.server";
import type { Tables } from "@/integrations/supabase/types";
const booking = {
  status: "pending_payment",
  razorpay_order_id: "order_test",
  amount_paise: 49900,
  currency: "INR",
} as Tables<"consultations">;
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
function setup(order: unknown) {
  vi.stubEnv("LOVABLE_API_KEY", "test-only");
  vi.stubEnv("RAZORPAY_CONNECTION_KEY", "test-only");
  vi.stubEnv("RAZORPAY_CONNECTION_KEY_ID", "test-only");
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(order)));
}
it("rejects a different Razorpay amount instead of confirming a ₹499 booking", async () => {
  setup({ id: "order_test", amount: 100, amount_paid: 49900, status: "paid", currency: "INR" });
  await expect(verifyAndConfirmConsultation(booking)).rejects.toThrow("does not match");
});
it("rejects a different currency", async () => {
  setup({ id: "order_test", amount: 49900, amount_paid: 49900, status: "paid", currency: "USD" });
  await expect(verifyAndConfirmConsultation(booking)).rejects.toThrow("does not match");
});
it("keeps an unpaid order pending", async () => {
  setup({ id: "order_test", amount: 49900, amount_paid: null, status: "created", currency: "INR" });
  await expect(verifyAndConfirmConsultation(booking)).resolves.toBe(booking);
});
