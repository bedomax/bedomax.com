import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { getLocale } from "@/lib/locale"
import { messages } from "@/lib/messages"
import { socialMetadata } from "@/lib/seo"

const WHATSAPP_URL = "https://wa.me/56956134306"

function whatsappHref(message: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
}

function LinkedText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\))/g)
  return parts.map((part, index) => {
    const match = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(part)
    if (!match) return part
    return (
      <a
        key={index}
        href={match[2]}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-brand-accent decoration-2 underline-offset-[3px] hover:decoration-white"
      >
        {match[1]}
      </a>
    )
  })
}

const title = "Pricing and Plans to Work Together"
const description =
  "Free 30-minute advisory, a one-hour session for $60, a monthly product plan for $999, or a custom quote. Compare the plans and get in touch."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/services",
  },
  ...socialMetadata({
    title: `${title} | Bedo - Software Engineer`,
    description,
    url: "/services",
  }),
}

export default function ServicesPage() {
  const copy = messages(getLocale()).services

  return (
    <div className="relative min-h-screen overflow-x-clip bg-brand-500 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden bg-brand-500 sm:h-[460px] lg:h-[520px]" aria-hidden="true">
        <Image
          src="/images/services-hero-background.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_72%] opacity-[0.46] mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(24_71_191/0.58)_0%,rgb(24_71_191/0.36)_40%,rgb(24_71_191/0.14)_62%,#1847BF_100%)]" />
      </div>

      <Header overlay />

      <main className="relative z-10 px-4 pb-16 pt-4 sm:px-6 lg:px-12 lg:pb-20 lg:pr-[200px] lg:pt-[108px]">
        <p className="mt-5 font-sans text-xs font-medium tracking-[2.35px] lg:mt-6">{copy.eyebrow}</p>
        <div className="mt-2 h-1 w-14 bg-brand-accent" aria-hidden="true" />

        <h1 className="mt-4 font-heading text-[36px] font-extrabold leading-[0.95] tracking-[-1.2px] sm:text-[52px] lg:text-[64px] lg:leading-[1.02] lg:tracking-[-2px]">
          {copy.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="mt-4 max-w-[40rem] font-serif text-[18px] leading-[1.45] sm:text-[20px] lg:text-[22px]">
          {copy.intro}
        </p>
        <p className="mt-3 font-serif text-[15px] leading-6 text-white/75">{copy.currency}</p>
        <p className="mt-2 max-w-[40rem] font-serif text-[15px] leading-6 text-white/75">{copy.discount}</p>

        <div className="mt-8 max-w-[40rem] border-t border-white/20 pt-5">
          <p className="font-serif text-[16px] leading-[1.5] sm:text-[18px]">
            <LinkedText text={copy.trust.clients} />
          </p>
          <p className="mt-3 font-serif text-[16px] leading-[1.5] text-white/85 sm:text-[18px]">{copy.trust.terms}</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {copy.plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex h-full flex-col border p-5 sm:p-6 ${
                plan.badge ? "border-brand-accent" : "border-white/25"
              }`}
            >
              <div className="flex min-h-6 items-start justify-between gap-3">
                <p className="font-sans text-xs font-bold tracking-[2.4px]">{plan.meta}</p>
                {plan.badge ? (
                  <p className="font-sans text-[11px] font-bold tracking-[1.6px] text-brand-accent">{plan.badge}</p>
                ) : null}
              </div>

              <h2 className="mt-3 font-heading text-[24px] font-extrabold leading-[1.05] tracking-[-0.5px] sm:text-[26px]">
                {plan.name}
              </h2>

              <p className="mt-5 font-heading text-[40px] font-extrabold leading-none tracking-[-1.4px] sm:text-[44px]">
                {plan.price}
              </p>
              <p className="mt-2 font-serif text-[16px] leading-6 text-white/75">{plan.period}</p>

              <p className="mt-4 font-serif text-[16px] leading-[1.45]">{plan.summary}</p>

              <ul className="mt-4 flex flex-col gap-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2 font-serif text-[15px] leading-[1.4]">
                    <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 bg-brand-accent" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <a
                  href={whatsappHref(plan.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center bg-brand-accent px-4 py-2.5 text-center font-sans text-[15px] font-bold text-brand-navy transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {plan.cta} ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 max-w-[40rem] border-t border-white/20 pt-5">
          <p className="font-serif text-[16px] leading-[1.5] sm:text-[18px]">{copy.talks.note}</p>
          <a
            href={whatsappHref(copy.talks.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center bg-brand-accent px-4 py-2.5 text-center font-sans text-[15px] font-bold text-brand-navy transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto sm:min-w-[12rem]"
          >
            {copy.talks.cta} ↗
          </a>
        </div>

        <p className="mt-8 max-w-[40rem] font-serif text-[16px] leading-[1.5] text-white/85 sm:text-[18px]">
          <LinkedText text={copy.support} />
        </p>
      </main>

      <footer className="relative z-10 px-4 pb-8 sm:px-6 lg:px-12">
        <Link href="/" className="font-sans text-xs">
          @bedomax
        </Link>
      </footer>
    </div>
  )
}
