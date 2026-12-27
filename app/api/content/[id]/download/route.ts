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
  const content = await prisma.content.findUnique({ where: { id } })
  if (!content) {
    return Response.json({ error: "Not found" }, { status: 404 })
  }

  const user = await prisma.user.findUnique({
    where: { email: buyer.email },
  })
  if (!user) return Response.json({ error: "User not found" }, { status: 404 })

  await prisma.download.create({
    data: { userId: user.id, contentId: content.id },
  })

  const name = content.title.replace(/#\S+/g, "").replace(/[^a-zA-Z0-9 \-_]/g, "").trim()
  const filename = name + (content.type === "ebook" ? ".pdf" : ".mp4")
  const url = await getDownloadUrl(content.r2Key, filename)
  return Response.json({ url })
}
