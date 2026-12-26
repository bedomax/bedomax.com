import Link from "next/link"
import { getLocale } from "@/lib/locale"
import { messages } from "@/lib/messages"

const CALENDLY_URL = "https://calendly.com/bedomax"

export function Hero() {
  const copy = messages(getLocale()).hero

  return (
    <main className="relative z-10 flex flex-1 flex-col justify-center px-4 py-6 sm:px-6 lg:justify-start lg:px-[68px] lg:pb-16 lg:pt-[165px]">
      <h1 className="font-display text-[52px] font-black leading-[0.82] tracking-[-2px] text-white sm:text-[72px] sm:tracking-[-3px] lg:text-[148px] lg:leading-[122px] lg:tracking-[-5px]">
        <span className="block">{copy.line1}</span>
        {" "}
        <span className="block">{copy.line2}</span>
      </h1>

      <div className="lg:pl-[15px]">
        <p className="mt-4 font-sans text-[12px] leading-[18px] tracking-[2px] text-white sm:text-[13px] lg:mt-[11px] lg:text-[15px] lg:leading-[22px] lg:tracking-[2.6px]">
          {copy.eyebrow}
        </p>

        <div className="mt-4 h-1 w-[72px] bg-brand-accent lg:mt-5 lg:w-[90px]" aria-hidden="true" />

        <p className="mt-4 max-w-[36rem] font-serif text-[18px] font-normal leading-[1.35] tracking-[-0.2px] text-white sm:text-[22px] lg:mt-5 lg:max-w-[42rem] lg:text-[26px] lg:leading-[1.3]">
          {copy.subtitle}
        </p>

        <div className="mt-6 flex flex-col items-start gap-6 max-sm:pb-[13px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-3">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap bg-brand-accent px-4 py-2.5 font-sans text-[15px] font-bold text-brand-navy transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {copy.primaryCta} ↗
          </a>
          <Link
            href="/blog"
            className="inline-flex min-h-11 shrink-0 items-center font-sans text-[15px] font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white max-sm:-my-[13px] max-sm:w-full sm:w-auto sm:px-3"
          >
            <span className="underline decoration-brand-accent decoration-2 underline-offset-[3px] hover:decoration-white">
              {copy.blogCta}
            </span>
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-11 shrink-0 items-center font-sans text-[15px] font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white max-sm:-my-[13px] max-sm:w-full sm:w-auto sm:px-3"
          >
            <span className="underline decoration-brand-accent decoration-2 underline-offset-[3px] hover:decoration-white">
              {copy.servicesCta}
            </span>
          </Link>
        </div>
      </div>
    </main>
  )
}
