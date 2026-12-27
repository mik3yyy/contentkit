import { getStripe, PRICE_CENTS } from "@/lib/stripe"
import { CHECKOUT_OPEN, CHECKOUT_CLOSED_NOTICE } from "@/lib/checkout"

export async function POST() {
  if (!CHECKOUT_OPEN) {
    return Response.json({ error: CHECKOUT_CLOSED_NOTICE }, { status: 503 })
  }

  const paymentIntent = await getStripe().paymentIntents.create({
    amount: PRICE_CENTS,
    currency: "usd",
    automatic_payment_methods: { enabled: true },
  })

  return Response.json({ clientSecret: paymentIntent.client_secret })
}
