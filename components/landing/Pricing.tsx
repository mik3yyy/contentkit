import CheckoutForm from "@/app/checkout/CheckoutForm"
import { FILE_RIGHTS } from "@/lib/fileRights"

export default function Pricing() {
  return (
    <section id="pricing" className="bg-[#eeecea] py-12 md:py-24 min-h-screen flex flex-col justify-center">
      <div className="max-w-[1040px] mx-auto px-3 sm:px-6 w-full">

        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-[28px] sm:text-[38px] md:text-[52px] tracking-tight leading-tight">
            <span className="font-black text-black">One payment.</span>{" "}
            <span className="font-light italic text-gray-400">No subscription.</span>
          </h2>
        </div>

        {/* Card */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] rounded-3xl overflow-hidden shadow-2xl">

          {/* Left — dark product info (shows second on mobile so checkout is immediately visible) */}
          <div className="bg-[#111] p-10 flex flex-col order-2 md:order-1">
            <h3 className="text-[34px] leading-tight font-black text-white mb-3">ContentKit</h3>
            <p className="text-[13.5px] text-gray-400 leading-relaxed mb-8">
              A library of short vertical video clips and ebooks that you download as files.
            </p>

            <div className="flex-1">
              <h4 className="text-[13px] font-bold text-gray-200 mb-3">What you may do with the files</h4>
              <div className="space-y-3">
                {FILE_RIGHTS.map(line => (
                  <p key={line} className="text-[12.5px] text-gray-400 leading-relaxed">{line}</p>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="mt-8 pt-6 border-t border-white/10 flex items-baseline gap-3">
              <span className="text-[48px] font-black text-white leading-none">$12</span>
              <span className="text-gray-400 text-[13px]">one payment</span>
            </div>
          </div>

          {/* Right — checkout form (shows first on mobile) */}
          <div className="bg-white p-5 sm:p-7 md:p-10 flex flex-col justify-center order-1 md:order-2">
            <CheckoutForm />
          </div>

        </div>

      </div>
    </section>
  )
}
