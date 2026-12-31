import { NextResponse } from "next/server";
import Stripe from "stripe";
import * as z from "zod";

import { getStripePriceId } from "@/lib/content";

const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string(),
        quantity: z.number().int().min(1).max(99),
      })
    )
    .min(1)
    .max(20),
  phone: z.string().trim().max(30).optional(),
});

export async function POST(req: Request) {
  const body = checkoutSchema.safeParse(await req.json().catch(() => null));

  if (!body.success) {
    return new NextResponse("Invalid checkout request", { status: 400 });
  }

  const { items, phone } = body.data;
  const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = [];

  for (const { id, quantity } of items) {
    const price = getStripePriceId(id);

    if (!price) {
      return new NextResponse("Unknown donation option", { status: 400 });
    }

    line_items.push({ price, quantity });
  }

  if (!process.env.STRIPE_API_KEY) {
    console.error("[CHECKOUT] STRIPE_API_KEY is not configured");
    return new NextResponse("Checkout is unavailable", { status: 500 });
  }

  const stripe = new Stripe(process.env.STRIPE_API_KEY, {
    apiVersion: "2022-11-15",
    typescript: true,
  });
  const { origin } = new URL(req.url);
  const metadata = phone ? { phone } : undefined;

  try {
    const session = await stripe.checkout.sessions.create({
      line_items,
      mode: "subscription",
      success_url: `${origin}/cart?success=1`,
      cancel_url: `${origin}/cart`,
      payment_method_types: ["card", "us_bank_account"],
      payment_method_options: {
        us_bank_account: {
          financial_connections: { permissions: ["payment_method"] },
        },
      },
      metadata,
      // Shows the phone number on the subscription in the Stripe dashboard
      subscription_data: metadata ? { metadata } : undefined,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[CHECKOUT]", error);
    return new NextResponse("Checkout failed", { status: 500 });
  }
}
