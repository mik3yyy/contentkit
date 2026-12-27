import { NextRequest } from "next/server"
import { requireBuyer } from "@/lib/access"
import { prisma } from "@/lib/db"

export async function GET(req: NextRequest) {
  const buyer = await requireBuyer()
  if ("denied" in buyer) return buyer.denied

  const { searchParams } = new URL(req.url)
  const niche = searchParams.get("niche") || undefined
  const type  = searchParams.get("type")  || undefined
  const tag   = searchParams.get("tag")   || undefined
  const q     = searchParams.get("q")     || undefined

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const where: any = {
    ...(niche && niche !== "all" ? { niche }                                        : {}),
    ...(type  && type  !== "all" ? { type  }                                        : {}),
    ...(tag                      ? { tags: { has: tag } }                           : {}),
    ...(q                        ? { title: { contains: q, mode: "insensitive" } }  : {}),
  }

  const rows = await prisma.content.findMany({
    where,
    select: { id: true },
    orderBy: { createdAt: "desc" },
  })

  return Response.json({ ids: rows.map(r => r.id) })
}
