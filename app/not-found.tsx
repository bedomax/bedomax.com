import type { Metadata } from "next"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { getLocale } from "@/lib/locale"
import { messages } from "@/lib/messages"

export const metadata: Metadata = {
  title: "404",
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {
  const locale = getLocale()
  const copy = messages(locale).notFound

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-brand-500 text-white">
      <Header overlay />
      <main className="relative z-10 flex flex-1 flex-col justify-center px-4 pb-16 pt-28 sm:px-6 lg:px-12 lg:pt-[160px]">
        <p className="font-sans text-xs font-medium tracking-[2.35px]">404</p>
        <div className="mt-2 h-1 w-14 bg-brand-accent" aria-hidden="true" />
        <h1 className="mt-4 max-w-[40rem] font-heading text-[36px] font-extrabold leading-[0.95] tracking-[-1.2px] sm:text-[44px]">
          {copy.title}
        </h1>
        <p className="mt-4 max-w-[36rem] font-serif text-[18px] leading-[1.4] sm:text-[20px]">{copy.body}</p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-11 w-fit items-center bg-brand-accent px-4 py-2.5 font-sans text-[15px] font-bold text-brand-navy transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {copy.home}
        </Link>
      </main>
      <Footer />
    </div>
  )
}
