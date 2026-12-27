import Link from "next/link"
import VideoMarqueeStrip, { type VideoItem } from "@/components/ui/VideoMarqueeStrip"

export default function Hero({ items }: { items: VideoItem[] }) {
  return (
    <section className="bg-[#eeecea] pt-20 pb-0 text-center overflow-hidden">
      <div className="max-w-[860px] mx-auto px-6">
        {/* Headline */}
        <h1 className="font-black leading-[0.93] tracking-[-0.035em] text-black" style={{ fontSize: "clamp(38px,7vw,88px)" }}>
          Vertical clips<br />&amp; ebooks.
        </h1>
        <p className="font-light italic leading-[1.0] tracking-[-0.035em] text-gray-300 mt-2 mb-12" style={{ fontSize: "clamp(38px,7vw,88px)" }}>
          One payment.
        </p>

        {/* Sub */}
        <p className="text-[17px] text-gray-600 leading-relaxed max-w-[600px] mx-auto mb-10">
          A library of short vertical video clips and ebooks to use in your own posts, ads and client work.{" "}
          <strong className="text-black font-semibold">$12, one payment.</strong>
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          <Link href="#pricing" className="flex items-center gap-2 bg-black text-white font-semibold text-[15px] px-8 py-4 rounded-2xl hover:bg-gray-900 transition-colors">
            Get ContentKit
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
          </Link>
          <Link href="#whats-inside" className="flex items-center gap-2 bg-white text-black font-semibold text-[15px] px-8 py-4 rounded-2xl border border-gray-300 hover:border-gray-500 transition-colors">
            See what&apos;s inside
          </Link>
        </div>
      </div>

      {/* Scrolling strip of clips from the library */}
      {items.length >= 6 && (
        <VideoMarqueeStrip items={items} direction="forward" speed="normal" cardW={155} cardH={210} eager />
      )}
    </section>
  )
}
