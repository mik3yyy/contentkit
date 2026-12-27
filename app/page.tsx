import { prisma } from "@/lib/db"
import { PREVIEW_CLIPS, coverUrl } from "@/lib/previews"
import Navbar from "@/components/landing/Navbar"
import Hero from "@/components/landing/Hero"
import TheProblem from "@/components/landing/TheProblem"
import TheSolution from "@/components/landing/TheSolution"
import WhatsInside, { type ClipItem, type EbookItem } from "@/components/landing/WhatsInside"
import NichesSection, { type NicheRowData } from "@/components/landing/NichesSection"
import Pricing from "@/components/landing/Pricing"
import FAQ from "@/components/landing/FAQ"
import DarkCTA from "@/components/landing/DarkCTA"
import Footer from "@/components/landing/Footer"
import StickyBar from "@/components/landing/StickyBar"
import FadeIn from "@/components/ui/FadeIn"
import type { VideoItem } from "@/components/ui/VideoMarqueeStrip"

export const revalidate = 3000

function formatTitle(key: string): string {
  if (key === "money-finance") return "Money & Finance"
  return key.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
}

// Signed-out visitors only ever get the small copies in public/previews
function previewVideos(niche: string): VideoItem[] {
  return PREVIEW_CLIPS.filter(c => c.niche === niche)
    .map(c => ({ id: c.src, videoUrl: c.src, thumbnailUrl: null, niche }))
}

async function fetchEbookItems(count: number): Promise<EbookItem[]> {
  try {
    const rows = await prisma.content.findMany({
      where: { type: "ebook", thumbnailUrl: { not: null } },
      select: { id: true, thumbnailUrl: true, title: true },
      orderBy: { createdAt: "desc" },
      take: count,
    })
    return rows.map(row => ({ id: row.id, thumbnailUrl: coverUrl(row.thumbnailUrl), title: row.title }))
  } catch {
    return []
  }
}

export default async function LandingPage() {
  // Dynamically discover which niches have videos, ordered by clip count
  const nicheGroups = await prisma.content.groupBy({
    by: ["niche"],
    where: { type: "video" },
    _count: { id: true },
    orderBy: { _count: { id: "desc" } },
  }).catch(() => [])

  // Gaming goes last; everything else keeps count order
  const orderedNiches = [
    ...nicheGroups.filter(g => g.niche !== "gaming"),
    ...nicheGroups.filter(g => g.niche === "gaming"),
  ].filter(g => PREVIEW_CLIPS.some(c => c.niche === g.niche)).slice(0, 5)

  // Hero: top 2 niches (excludes gaming) for a premium first impression
  const heroNiches = orderedNiches
    .filter(g => g.niche !== "gaming")
    .slice(0, 2)
    .map(g => g.niche)

  const ebookItems = await fetchEbookItems(16)
  const heroItems: VideoItem[] = heroNiches.flatMap(previewVideos)

  // One clip per niche, so the grid looks varied
  const clipItems: ClipItem[] = orderedNiches.map(g => {
    const { id, videoUrl } = previewVideos(g.niche)[0]
    return { id, videoUrl: videoUrl!, thumbnailUrl: null }
  })

  const nicheRows: NicheRowData[] = orderedNiches.map((g, i) => ({
    key:       g.niche,
    title:     formatTitle(g.niche),
    items:     previewVideos(g.niche),
    direction: (i % 2 === 0 ? "forward" : "reverse") as "forward" | "reverse",
  }))

  return (
    <div className="bg-[#eeecea]">
      <Navbar />
      <Hero items={heroItems} />
      <FadeIn><TheProblem /></FadeIn>
      <FadeIn><TheSolution /></FadeIn>
      <FadeIn><WhatsInside clipItems={clipItems} ebookItems={ebookItems} niches={nicheGroups.map(g => formatTitle(g.niche))} /></FadeIn>
      <FadeIn><NichesSection rows={nicheRows} /></FadeIn>
      <FadeIn><Pricing /></FadeIn>
      <FadeIn><FAQ /></FadeIn>
      <FadeIn><DarkCTA /></FadeIn>
      <FadeIn><Footer /></FadeIn>
      <StickyBar />
    </div>
  )
}
