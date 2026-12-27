import { auth } from "@/lib/auth"

// Every address that hands out a paid file calls this first.
// hasPaid is read from the database each time (see the jwt callback in lib/auth.ts).
export async function requireBuyer(): Promise<{ email: string } | { denied: Response }> {
  const session = await auth()
  const email = session?.user?.email
  if (!email) return { denied: Response.json({ error: "Unauthorized" }, { status: 401 }) }
  if (!session.user.hasPaid) return { denied: Response.json({ error: "Payment required" }, { status: 403 }) }
  return { email }
}
