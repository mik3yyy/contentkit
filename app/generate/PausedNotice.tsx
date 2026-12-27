import Link from "next/link"
import { AI_PLAN_PAUSED_NOTICE } from "@/lib/checkout"

export default function PausedNotice() {
  return (
    <div className="max-w-lg mx-auto px-6 py-20 text-center">
      <h1 className="text-[26px] font-bold tracking-tight mb-3">AI videos are paused</h1>
      <p role="status" className="text-white/70 text-[15px] leading-relaxed mb-8">{AI_PLAN_PAUSED_NOTICE}</p>
      <Link href="/dashboard" className="inline-block bg-white text-black font-semibold text-[14px] rounded-xl px-5 py-2.5">
        Back to library
      </Link>
    </div>
  )
}
