"use client";

/**
 * Lädt Stripe.js erst, wenn tatsächlich bezahlt wird (keine Drittanbieter-Requests vorher).
 * Minimal typisiert, damit keine zusätzliche Abhängigkeit nötig ist.
 */
export type StripeElement = { mount: (el: HTMLElement) => void; destroy: () => void; on: (event: string, cb: (e: { complete?: boolean }) => void) => void };
export type StripeElements = { create: (type: "payment", options?: Record<string, unknown>) => StripeElement; submit: () => Promise<{ error?: { message?: string } }> };
export type StripeInstance = {
  elements: (options: Record<string, unknown>) => StripeElements;
  confirmPayment: (options: Record<string, unknown>) => Promise<{ error?: { message?: string }; paymentIntent?: { status: string } }>;
};

declare global {
  interface Window {
    Stripe?: (key: string, options?: Record<string, unknown>) => StripeInstance;
  }
}

let loading: Promise<void> | null = null;

export function loadStripe(publishableKey: string, locale: string): Promise<StripeInstance> {
  if (!loading) {
    loading = new Promise<void>((resolve, reject) => {
      if (window.Stripe) return resolve();
      const s = document.createElement("script");
      s.src = "https://js.stripe.com/v3/";
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => {
        loading = null;
        reject(new Error("stripe"));
      };
      document.head.appendChild(s);
    });
  }
  return loading.then(() => {
    if (!window.Stripe) throw new Error("stripe");
    return window.Stripe(publishableKey, { locale });
  });
}
