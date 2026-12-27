import { prisma } from "@/lib/db"
import { getDownloadUrl } from "@/lib/r2"
import { coverUrl } from "@/lib/previews"
import { auth } from "@/lib/auth"
import { notFound, redirect } from "next/navigation"
import VideoDetail from "./VideoDetail"

export default async function ClipDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  // The layout's check does not stop this page from running, so check here before making a file link
  const session = await auth()
  if (!session?.user?.hasPaid) redirect("/#pricing")

  const { id } = await params

  const item = await prisma.content.findUnique({
    where: { id },
    select: {
      id: true, title: true, type: true, niche: true, r2Key: true,
      thumbnailUrl: true, fileSizeBytes: true, durationSeconds: true, tags: true,
    },
  })
  if (!item) notFound()

  const [packItems, relatedItems] = await Promise.all([
    prisma.content.findMany({
      where: { niche: item.niche, type: item.type, id: { not: id } },
      select: { id: true, title: true, thumbnailUrl: true, durationSeconds: true, niche: true, type: true, tags: true },
      orderBy: { title: "asc" },
      take: 20,
    }),
    prisma.content.findMany({
      where: { niche: item.niche, type: item.type, id: { not: id } },
      select: { id: true, title: true, thumbnailUrl: true, durationSeconds: true, niche: true, type: true, tags: true },
      orderBy: { createdAt: "desc" },
      take: 12,
    }),
  ])

  let previewUrl: string | null = null
  if (item.type === "video") {
    try { previewUrl = await getDownloadUrl(item.r2Key) } catch { /* R2 not configured */ }
  }

  // The storage key stays on the server
  const { r2Key: _r2Key, ...shown } = item
  void _r2Key
  const withCover = <T extends { thumbnailUrl: string | null }>(c: T) => ({ ...c, thumbnailUrl: coverUrl(c.thumbnailUrl) })

  return (
    <VideoDetail
      item={withCover(shown)}
      packItems={packItems.map(withCover)}
      relatedItems={relatedItems.map(withCover)}
      previewUrl={previewUrl}
    />
  )
}
