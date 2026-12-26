import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { ContactForm } from "@/components/contact-form"
import { getLocale } from "@/lib/locale"
import { messages } from "@/lib/messages"
import { socialMetadata } from "@/lib/seo"

export async function generateMetadata(): Promise<Metadata> {
  const locale = getLocale()
  const title = locale === "es" ? "Conversemos" : "Let's talk"
  const description =
    locale === "es"
      ? "Agenda una reunión, escribe por WhatsApp o envíame un correo si quieres revisar un proyecto con IA o simplemente saludar."
      : "Book a meeting, write on WhatsApp, or send an email if you want to review an AI project or just say hello."

  return {
    title,
    description,
    alternates: {
      canonical: "/contact",
    },
    ...socialMetadata({
      title: `${title} | Bedo`,
      description,
      url: "/contact",
      locale: locale === "es" ? "es_LA" : "en_US",
    }),
  }
}

const elsewhere = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/bedomax/" },
  { name: "GitHub", href: "https://github.com/bedomax" },
  { name: "Instagram", href: "https://instagram.com/bedomax" },
]

const socialLinks = [
  { name: "GITHUB", href: "https://github.com/bedomax" },
  { name: "LINKEDIN", href: "https://www.linkedin.com/in/bedomax/" },
  { name: "INSTAGRAM", href: "https://instagram.com/bedomax" },
]

export default function ContactPage() {
  const copy = messages(getLocale()).contact

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-brand-500 text-white">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px] overflow-hidden bg-brand-500" aria-hidden="true">
        <Image
          src="/images/hero-background.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-500 from-10% via-brand-500/75 via-45% to-transparent" />
      </div>

      <Header overlay />

      <main className="relative z-10 flex-1 px-4 pb-16 pt-4 sm:px-6 lg:px-12 lg:pb-20 lg:pr-[220px] lg:pt-[108px]">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-x-20">
          <div>
            <p className="mt-5 font-sans text-xs font-medium tracking-[2.35px] lg:mt-6">{copy.eyebrow}</p>
            <div className="mt-2 h-1 w-14 bg-brand-accent" aria-hidden="true" />

            <h1 className="mt-4 font-heading text-[36px] font-extrabold leading-[0.95] tracking-[-1.2px] sm:text-[44px] lg:text-[48px] lg:leading-[46px] lg:tracking-[-1.8px]">
              {copy.title.map((line, index) => (
                <span key={line} className="block">
                  {index > 0 ? " " : null}
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-4 max-w-[420px] font-serif text-[18px] leading-[1.35] sm:text-[20px] lg:text-[22px] lg:leading-[30px]">
              {copy.intro}
            </p>

            <div className="mt-8">
              <p className="font-sans text-xs tracking-[1.8px]">{copy.calendly}</p>
              <a
                href="https://calendly.com/bedomax"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center bg-brand-accent px-4 py-2.5 font-sans text-[15px] font-bold text-brand-navy transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {copy.calendlyAction} ↗
              </a>
            </div>

            <div className="mt-8">
              <p className="font-sans text-xs tracking-[1.8px]">{copy.email}</p>
              <a href="mailto:i@bedomax.com" className="mt-2 inline-flex flex-col gap-1">
                <span className="font-serif text-[28px] leading-8 sm:text-[32px]">i@bedomax.com</span>
                <span className="h-1 w-full bg-brand-accent" />
              </a>
            </div>

            <div className="mt-8">
              <p className="font-sans text-xs tracking-[1.8px]">{copy.whatsapp}</p>
              <a
                href="https://wa.me/56956134306"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center bg-brand-accent px-4 py-2.5 font-sans text-[15px] font-bold text-brand-navy transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {copy.whatsappAction} ↗
              </a>
              <p className="mt-2 font-serif text-[18px] leading-6">+56 9 5613 4306</p>
            </div>

            <div className="mt-8">
              <p className="font-sans text-xs tracking-[1.8px]">{copy.elsewhere}</p>
              <div className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
                {elsewhere.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-col gap-1 font-sans text-[16px] font-bold leading-5"
                  >
                    {link.name} ↗
                    <span className="h-px w-full bg-white" />
                  </a>
                ))}
              </div>
            </div>

            <p className="mt-6 font-serif text-[16px] leading-6">{copy.based}</p>
          </div>

          <div className="lg:pt-[52px]">
            <h2 className="font-heading text-[32px] font-extrabold leading-none tracking-[-0.8px] sm:text-[40px]">
              {copy.noteTitle}
            </h2>
            <p className="mt-2 font-serif text-[20px] leading-7 sm:text-[22px]">{copy.noteIntro}</p>
            <ContactForm />
          </div>
        </div>
      </main>

      <div className="relative z-10 mt-8 border-t border-white px-4 py-4 sm:px-6 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="inline-flex min-h-11 items-center font-sans text-xs">
            @bedomax
          </Link>
          <nav aria-label="Social links" className="flex gap-8 font-sans text-xs tracking-[1.45px]">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center justify-center transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  )
}
