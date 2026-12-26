import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { getLocale } from "@/lib/locale"
import { messages } from "@/lib/messages"
import { socialMetadata } from "@/lib/seo"
import { ORGANIZATION_ID, PERSON_ID, PERSON_NAME, SITE_URL, whatsappHref } from "@/lib/site"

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

export async function generateMetadata(): Promise<Metadata> {
  const locale = getLocale()
  const title =
    locale === "es"
      ? "Asesoría para llevar tu proyecto de IA a un producto real"
      : "Advisory to take your AI project to a real product"
  const description =
    locale === "es"
      ? "Revisemos tu prototipo de IA, la parte técnica y los siguientes pasos para lanzar. Agenda 30 minutos gratis o una sesión de una hora."
      : "Let's review your AI prototype, the technical side, and the next steps to launch. Book 30 free minutes or a one-hour session."

  return {
    title,
    description,
    alternates: {
      canonical: "/services",
    },
    ...socialMetadata({
      title: `${title} | Bedo`,
      description,
      url: "/services",
      locale: locale === "es" ? "es_LA" : "en_US",
    }),
  }
}

export default function ServicesPage() {
  const locale = getLocale()
  const copy = messages(locale).services
  const siteUrl = SITE_URL
  const provider = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON_NAME,
    url: siteUrl,
    worksFor: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Bedomax SpA",
      url: siteUrl,
    },
  }
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Asesoría para llevar tu proyecto de IA a un producto real",
    url: `${siteUrl}/services`,
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Asesoría gratuita",
          description: "30 minutos",
          provider,
        },
        price: "0",
        priceCurrency: "USD",
        url: "https://calendly.com/bedomax",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Sesión de trabajo",
          description: "1 hora",
          provider,
        },
        price: "60",
        priceCurrency: "USD",
        url: "https://calendly.com/bedomax",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Producto mensual",
          description: "6 horas semanales",
          provider,
        },
        price: "999",
        priceCurrency: "USD",
        url: whatsappHref("Hola Bedo, quiero consultar el plan mensual de producto."),
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "A la medida",
          description: "Cotización después de una reunión",
          provider,
        },
        url: whatsappHref("Hola Bedo, quiero pedir una cotización a la medida."),
      },
    ],
  }
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-brand-500 text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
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
          {copy.title.map((line, index) => (
            <span key={line} className="block">
              {index > 0 ? " " : null}
              {line}
            </span>
          ))}
        </h1>

        <p className="mt-4 max-w-[56rem] font-serif text-[18px] leading-[1.45] sm:text-[20px] lg:text-[22px]">
          {copy.intro}
        </p>

        <section className="mt-10 max-w-[56rem]">
          <h2 className="font-heading text-[24px] font-extrabold leading-none tracking-[-0.5px] sm:text-[28px]">
            {copy.audienceTitle}
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {copy.audience.map((item) => (
              <li key={item} className="flex gap-2 font-serif text-[16px] leading-[1.45] sm:text-[18px]">
                <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 bg-brand-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 max-w-[56rem]">
          <h2 className="font-heading text-[24px] font-extrabold leading-none tracking-[-0.5px] sm:text-[28px]">
            {copy.howTitle}
          </h2>
          <ol className="mt-4 flex flex-col gap-3">
            {copy.how.map((item, index) => (
              <li key={item} className="flex gap-3 font-serif text-[16px] leading-[1.45] sm:text-[18px]">
                <span className="font-sans text-[13px] font-bold tracking-[1.4px] text-brand-accent">{index + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10 max-w-[56rem]">
          <h2 className="font-heading text-[24px] font-extrabold leading-none tracking-[-0.5px] sm:text-[28px]">
            {copy.whyTitle}
          </h2>
          <p className="mt-4 font-serif text-[16px] leading-[1.5] sm:text-[18px]">{copy.why}</p>
        </section>

        <p className="mt-10 font-serif text-[15px] leading-6 text-white/75">{copy.currency}</p>
        <p className="mt-2 max-w-[56rem] font-serif text-[15px] leading-6 text-white/75">{copy.discount}</p>

        <div className="mt-8 max-w-[56rem] border-t border-white/20 pt-5">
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
                  href={plan.href || whatsappHref(plan.whatsapp)}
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

        <div className="mt-10 max-w-[56rem] border-t border-white/20 pt-5">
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

        <p className="mt-8 max-w-[56rem] font-serif text-[16px] leading-[1.5] text-white/85 sm:text-[18px]">
          <LinkedText text={copy.support} />
        </p>

        <section className="mt-12 max-w-[56rem] border-t border-white/20 pt-8">
          <h2 className="font-heading text-[24px] font-extrabold leading-none tracking-[-0.5px] sm:text-[28px]">
            {copy.faqTitle}
          </h2>
          <div className="mt-6 border-t border-white/15">
            {copy.faq.map((item) => (
              <details key={item.q} className="group border-b border-white/15">
                <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-4 py-4 font-heading text-[18px] font-bold leading-[1.3] tracking-[-0.3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <span className="mt-0.5 shrink-0 font-sans text-[22px] font-normal leading-none text-brand-accent" aria-hidden="true">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <p className="pb-4 font-serif text-[16px] leading-[1.5] text-white/90 sm:text-[18px]">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative z-10 px-4 pb-8 sm:px-6 lg:px-12">
        <Link href="/" className="inline-flex min-h-11 items-center font-sans text-xs">
          @bedomax
        </Link>
      </footer>
    </div>
  )
}
