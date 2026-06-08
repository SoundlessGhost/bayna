/**
 * Phase 6 — Order notifications (SMS + email to client).
 *
 * Interface reserved now so the order pipeline (Phase 3) can depend on a stable
 * shape. Provider adapters are wired LAST, using the client's creds via env
 * vars (see .env.example). DO NOT implement provider calls before Phase 6.
 */

export interface OrderNotification {
  orderId: string;
  customerName: string;
  customerPhone: string;
  address: string;
  items: { name: string; qty: number; price: number }[];
  subtotal: number;
  deliveryArea: "inside_dhaka" | "outside_dhaka";
  deliveryCharge: number;
  total: number;
  placedAt: string;
}

export interface NotificationChannel {
  /** Deliver one order notification. Implemented in Phase 6. */
  send(payload: OrderNotification): Promise<{ ok: boolean; error?: string }>;
}

/** No-op placeholder until Phase 6 wiring. */
export const noopChannel: NotificationChannel = {
  async send() {
    return { ok: true };
  },
};
