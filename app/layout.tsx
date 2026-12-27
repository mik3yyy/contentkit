import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Tracker from "@/components/analytics/Tracker"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "ContentKit – Short vertical clips and ebooks. One payment.",
  description:
    "A library of short vertical video clips and ebooks. $12, one payment.",
  metadataBase: new URL("https://contentkit.houseofmichaels.com"),
  openGraph: {
    title: "ContentKit – Short vertical clips and ebooks. One payment.",
    description:
      "A library of short vertical video clips and ebooks. $12, one payment.",
    url: "https://contentkit.houseofmichaels.com",
    siteName: "ContentKit",
    images: [{ url: "/og-image.png", width: 1024, height: 1024, alt: "ContentKit" }],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "ContentKit – Short vertical clips and ebooks. One payment.",
    description: "A library of short vertical video clips and ebooks. $12, one payment.",
    images: ["/og-image.png"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-full">
        <Tracker />
        {children}
      </body>
    </html>
  )
}
