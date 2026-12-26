import { billingKey } from "@/lib/billing-guard";
import Stripe from "stripe";

export function getStripe() {
  return new Stripe(billingKey(), {
    apiVersion: "2025-02-24.acacia",
  });
}

export const PRICE_IDS = {
  monthly: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_MONTHLY!,
  yearly: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_YEARLY!,
};
