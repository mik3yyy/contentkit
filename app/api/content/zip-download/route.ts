import { NextRequest } from "next/server"
import JSZip from "jszip"
import { requireBuyer } from "@/lib/access"
import { prisma } from "@/lib/db"
import { getDownloadUrl } from "@/lib/r2"

const MAX_ITEMS = 150

function safeFilename(title: string, type: string): string {
  const clean = title
    .replace(/#\S+/g, "")
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
  return (clean || "file") + (type === "ebook" ? ".pdf" : ".mp4")
}

function folderName(niche: string): string {
  return niche
    .replace(/-/g, " ")
    .replace(/\b\w/g, l => l.toUpperCase())
}

export async function POST(req: NextRequest) {
  const buyer = await requireBuyer()
  if ("denied" in buyer) return buyer.denied

  const { ids, zipName } = await req.json() as { ids: string[]; zipName?: string }
  if (!Array.isArray(ids) || ids.length === 0) return Response.json({ error: "No ids" }, { status: 400 })
  if (ids.length > MAX_ITEMS) return Response.json({ error: `Max ${MAX_ITEMS} items per ZIP` }, { status: 400 })

  const items = await prisma.content.findMany({
    where: { id: { in: ids } },
    select: { id: true, title: true, type: true, niche: true, r2Key: true },
  })

  // Group by niche
  const byNiche = new Map<string, typeof items>()
  for (const item of items) {
    const arr = byNiche.get(item.niche) ?? []
    arr.push(item)
    byNiche.set(item.niche, arr)
  }

  const zip = new JSZip()
  let added = 0

  // De-duplicate filenames within each folder
  for (const [niche, nicheItems] of byNiche) {
    const folder = zip.folder(folderName(niche))!
    const seen = new Map<string, number>()

    await Promise.all(
      nicheItems.map(async item => {
        try {
          const base = safeFilename(item.title, item.type)
          const count = (seen.get(base) ?? 0) + 1
          seen.set(base, count)
          const filename = count > 1
            ? base.replace(/(\.\w+)$/, ` (${count})$1`)
            : base

          const url = await getDownloadUrl(item.r2Key)
          const res = await fetch(url)
          if (!res.ok) return
          const buf = await res.arrayBuffer()
          folder.file(filename, buf, { compression: "STORE" })
          added++
        } catch {
          // skip failed items silently
        }
      })
    )
  }

  if (added === 0) return Response.json({ error: "The files could not be opened" }, { status: 502 })

  const zipBuffer = await zip.generateAsync({
    type: "nodebuffer",
    compression: "STORE",   // no re-compression — videos are already compressed
  })

  const name = (zipName ?? "contentkit").replace(/[^a-zA-Z0-9 \-_]/g, "").trim()

  // Sent in pieces, because the host limits the size of an answer sent in one go
  const CHUNK = 256 * 1024
  let sent = 0
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (sent >= zipBuffer.length) return controller.close()
      controller.enqueue(new Uint8Array(zipBuffer.subarray(sent, sent + CHUNK)))
      sent += CHUNK
    },
  })

  return new Response(body, {
    headers: {
      "Content-Type":        "application/zip",
      "Content-Disposition": `attachment; filename="${encodeURIComponent(name)}.zip"`,
    },
  })
}
