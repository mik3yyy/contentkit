import { NextRequest } from "next/server"
import { requireBuyer } from "@/lib/access"
import { prisma } from "@/lib/db"
import { getDownloadUrl } from "@/lib/r2"

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const buyer = await requireBuyer()
  if ("denied" in buyer) return buyer.denied

  const { id } = await params
  const item = await prisma.content.findUnique({ where: { id }, select: { r2Key: true } })
  if (!item) return Response.json({ error: "Not found" }, { status: 404 })

  const url = await getDownloadUrl(item.r2Key)
  return Response.json({ url })
}
