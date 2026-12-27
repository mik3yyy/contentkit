import Link from "next/link"

export default function TheSolution() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-[740px] mx-auto px-6">
        <h2 className="font-black leading-[0.93] tracking-tight text-black mb-2" style={{ fontSize: "clamp(32px,4vw,52px)" }}>
          A library, not a folder.
        </h2>
        <p className="font-light italic leading-[1.05] tracking-tight text-gray-300 mb-8" style={{ fontSize: "clamp(32px,4vw,52px)" }}>
          No subscription.
        </p>
        <p className="text-[15px] text-gray-500 leading-relaxed mb-10">
          Filter by niche and preview a clip before you download it.
        </p>
        <div className="flex items-center gap-3">
          <Link href="#pricing" className="flex items-center gap-2 bg-black text-white font-semibold text-[14px] px-6 py-3.5 rounded-xl hover:bg-gray-900 transition-colors">
            Get ContentKit
            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
          </Link>
          <Link href="#whats-inside" className="flex items-center gap-2 border border-gray-300 text-black font-semibold text-[14px] px-6 py-3.5 rounded-xl hover:border-gray-500 transition-colors">
            Browse content
          </Link>
        </div>
      </div>
    </section>
  )
}
