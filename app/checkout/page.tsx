import Image from "next/image"
import CheckoutForm from "./CheckoutForm"

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-[#eeecea] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-[1000px] grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
        {/* Left: summary */}
        <div className="pt-4">
          <div className="flex items-center gap-2.5 mb-8">
            <Image src="/icon.png" alt="ContentKit" width={32} height={32} className="rounded-lg" />
            <span className="font-bold text-[17px]">ContentKit</span>
          </div>

          <h1 className="text-[28px] sm:text-[36px] font-black tracking-tight text-black leading-tight mb-2">
            Clips and ebooks.<br />Pay once.
          </h1>
          <p className="text-[16px] text-gray-500 mb-8">A library of short vertical video clips and ebooks. No subscription.</p>

          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-[48px] font-black text-black">$12</span>
          </div>
          <p className="text-[13px] text-gray-500">One payment</p>
        </div>

        {/* Right: payment form */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
          <CheckoutForm />
        </div>
      </div>
    </div>
  )
}
