import { z } from "zod";

export const orderItemSchema = z.object({
  slug: z.string().min(1).max(120),
  options: z.record(z.string(), z.string()).nullable().optional(),
  quantity: z.coerce.number().int().min(1).max(20),
});

export const deliveryAreaSchema = z.enum(["inside_dhaka", "outside_dhaka"]);

export const orderSchema = z.object({
  items: z.array(orderItemSchema).min(1, "Your cart is empty").max(50),
  customerName: z.string().trim().min(2, "Name is too short").max(80),
  // International E.164 (selector emits +<countrycode><number>).
  phone: z
    .string()
    .trim()
    .regex(/^\+[1-9]\d{6,14}$/, "Enter a valid phone number"),
  address: z
    .string()
    .trim()
    .min(10, "Please enter your full delivery address")
    .max(400),
  email: z
    .union([z.string().trim().email("Enter a valid email"), z.literal("")])
    .optional(),
  deliveryArea: deliveryAreaSchema,
  paymentMethod: z.literal("cod").default("cod"),
  // Honeypot — hidden from humans; bots tend to fill it. Handled in the route.
  company: z.string().max(120).optional(),
});

export type OrderInput = z.infer<typeof orderSchema>;
export type OrderItemInput = z.infer<typeof orderItemSchema>;
export type DeliveryArea = z.infer<typeof deliveryAreaSchema>;

/** Fields the customer types (cart items + delivery area injected on submit). */
export const customerFieldsSchema = orderSchema.pick({
  customerName: true,
  phone: true,
  address: true,
  email: true,
});

export type CustomerFields = z.infer<typeof customerFieldsSchema>;
