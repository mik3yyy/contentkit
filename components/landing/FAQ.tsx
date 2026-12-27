"use client"

import { useState } from "react"
import { FILE_RIGHTS } from "@/lib/fileRights"

const FAQS = [
  {
    q: "What exactly is ContentKit?",
    a: "A library of short vertical video clips and ebooks. You sign in, search, preview and download the files.",
  },
  {
    q: "Is it really a one-time payment?",
    a: "Yes. The library is $12, paid once. There is no subscription for it.",
  },
  {
    q: "What may I do with the files?",
    a: FILE_RIGHTS.join(" "),
  },
  {
    q: "How do I get the files after paying?",
    a: "You set a password for your account, sign in, and download from your library. You can filter by niche and preview clips first.",
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="bg-[#eeecea] py-24">
      <div className="max-w-[740px] mx-auto px-6">
        <h2 className="text-[42px] font-black tracking-tight text-black mb-14 text-center">Frequently asked questions.</h2>
        <div className="divide-y divide-gray-200">
          {FAQS.map((item, i) => (
            <div key={i} className="py-5">
              <button
                className="w-full flex items-center justify-between text-left select-none"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-[16px] font-semibold text-black pr-4">{item.q}</span>
                <span className={`shrink-0 w-6 h-6 flex items-center justify-center text-gray-400 transition-transform duration-200 ${open === i ? "rotate-45" : ""}`}>
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </span>
              </button>
              {open === i && (
                <p className="text-[14px] text-gray-500 leading-relaxed mt-3 pr-8">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
