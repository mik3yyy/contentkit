"use client"

import { useEffect, useRef, useState } from "react"

export type ClipItem  = { id: string; videoUrl: string; thumbnailUrl: string | null }
export type EbookItem = { id: string; thumbnailUrl: string | null; title: string }

// ── Autoplay video — lazy mount + play when near viewport ────────────────────

function AutoplayVideo({ src, className }: { src: string; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const ref     = useRef<HTMLVideoElement>(null)
  const [playing,  setPlaying]  = useState(false)
  const [mounted,  setMounted]  = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mobile = window.innerWidth < 768
    setIsMobile(mobile)
  }, [])

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    // Mobile: only mount+play when actually in view (tight margin).
    // Desktop: preload 300px ahead so video is ready before visible.
    const margin = isMobile ? "400px 0px" : "300px 0px"
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setMounted(true)
          ref.current?.play().catch(() => {})
        } else {
          ref.current?.pause()
        }
      },
      { threshold: 0.1, rootMargin: margin }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [isMobile])

  return (
    <div ref={wrapRef} className={className} style={{ position: "absolute", inset: 0 }}>
      {mounted && (
        <video
          ref={ref}
          src={src}
          autoPlay muted loop playsInline
          preload={isMobile ? "metadata" : "auto"}
          className={`w-full h-full object-cover transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"}`}
          onPlaying={() => setPlaying(true)}
        />
      )}
    </div>
  )
}

// ── Vertical ebook marquee ───────────────────────────────────────────────────

function EbookColumn({ items, direction }: { items: EbookItem[]; direction: "down" | "up" }) {
  const doubled = [...items, ...items]
  const cls = direction === "down" ? "marquee-vert-down" : "marquee-vert-up"
  return (
    <div className="flex-1 overflow-hidden">
      <div className={cls} style={{ gap: 10 }}>
        {doubled.map((item, i) => (
          <div
            key={`${item.id}-${i}`}
            className="shrink-0 rounded-xl overflow-hidden bg-gray-200"
            style={{ aspectRatio: "3/4", minHeight: 100 }}
          >
            {item.thumbnailUrl
              ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.thumbnailUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              )
              : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900">
                  <svg width="24" height="24" fill="none" stroke="#9ca3af" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                  </svg>
                </div>
              )
            }
          </div>
        ))}
      </div>
    </div>
  )
}

function EbookMarquee({ items }: { items: EbookItem[] }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setActive(true) },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const cols = 4
  const perCol = Math.max(3, Math.ceil(items.length / cols))
  const columns = Array.from({ length: cols }, (_, c) => {
    const slice = items.slice(c * perCol, (c + 1) * perCol)
    return slice.length ? slice : items.slice(0, perCol)
  })

  return (
    <div
      ref={wrapRef}
      className="flex gap-2.5 overflow-hidden rounded-2xl"
      style={{
        height: 260,
        maskImage: "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
        opacity: active ? 1 : 0,
        transition: "opacity 0.6s",
      }}
    >
      {columns.map((col, i) => (
        // columns 2 & 3 hidden on mobile — 2-column layout keeps it readable on small screens
        <div key={i} className={i >= 2 ? "hidden sm:contents" : "contents"}>
          <EbookColumn items={col} direction={i % 2 === 0 ? "down" : "up"} />
        </div>
      ))}
    </div>
  )
}

// ── Main section ─────────────────────────────────────────────────────────────

export default function WhatsInside({
  clipItems,
  ebookItems,
  niches,
}: {
  clipItems:  ClipItem[]
  ebookItems: EbookItem[]
  niches:     string[]
}) {
  return (
    <section id="whats-inside" className="bg-[#eeecea] py-12">
      <div className="max-w-[1160px] mx-auto px-6">
        <h2 className="font-black leading-[0.93] tracking-tight text-black" style={{ fontSize: "clamp(30px,5vw,62px)" }}>Videos are the main event.</h2>
        <p className="font-light italic leading-[1.05] tracking-tight text-gray-300 mb-10" style={{ fontSize: "clamp(30px,5vw,62px)" }}>Ebooks come with them.</p>

        {/* Clips card */}
        <div className="bg-white rounded-3xl p-6 md:p-8 mb-5 border border-gray-100 shadow-sm">
          <h3 className="text-[24px] md:text-[30px] font-bold text-black mb-2">Short vertical clips</h3>
          <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed mb-6 max-w-[500px]">Video clips for TikTok, Reels and Shorts, sorted by niche.</p>

          {clipItems.length > 0 && (
            <div className="grid grid-cols-3 md:grid-cols-7 gap-2 mb-6">
              {clipItems.slice(0, Math.min(7, clipItems.length)).map((item, idx) => (
                // On mobile only 3 clips play — fewer simultaneous decoders = smoother playback
                <div
                  key={item.id}
                  className={`relative rounded-xl overflow-hidden bg-gray-200 ${idx >= 3 ? "hidden md:block" : ""}`}
                  style={{ height: 175 }}
                >
                  <AutoplayVideo src={item.videoUrl} />
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {niches.map(n => (
              <span key={n} className="border border-gray-200 rounded-lg px-3 py-2 text-[12px] font-medium">{n}</span>
            ))}
          </div>
        </div>

        {/* Ebooks */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm overflow-hidden">
          <h3 className="text-[22px] md:text-[26px] font-bold text-black mb-3">Ebooks</h3>
          <p className="text-[14px] text-gray-500 leading-relaxed mb-6">Ebooks to read, use in your work, or include in a product of your own.</p>
          <EbookMarquee items={ebookItems} />
        </div>
      </div>
    </section>
  )
}
