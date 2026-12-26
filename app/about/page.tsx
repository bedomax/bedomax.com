import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { BeliefRotator } from "@/components/belief-rotator"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VolunteerPhotos } from "@/components/volunteer-photos"
import { SelfieAvatar } from "@/components/selfie-avatar"
import { getLocale } from "@/lib/locale"
import { messages } from "@/lib/messages"
import { socialMetadata } from "@/lib/seo"

export async function generateMetadata(): Promise<Metadata> {
  const locale = getLocale()
  const title = locale === "es" ? "Mi historia" : "My story"
  const description =
    locale === "es"
      ? "Más de 20 años construyendo software, startups y productos con IA. Conoce mi recorrido, los proyectos en los que trabajo hoy y cómo podemos conversar."
      : "More than 20 years building software, startups, and AI products. Read my path, the projects I work on today, and how we can talk."

  return {
    title,
    description,
    alternates: {
      canonical: "/about",
    },
    ...socialMetadata({
      title: `${title} | Bedo`,
      description,
      url: "/about",
      locale: locale === "es" ? "es_LA" : "en_US",
    }),
  }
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
        rel="noreferrer"
        className="underline decoration-brand-accent decoration-2 underline-offset-[3px] hover:decoration-white"
      >
        {match[1]}
      </a>
    )
  })
}

export default function AboutPage() {
  const copy = messages(getLocale()).about
  return (
    <div className="flex min-h-screen flex-col bg-brand-500">
      <section className="relative overflow-hidden bg-brand-500">
        <Image
          src="/images/about-hero-background.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover mix-blend-luminosity"
          aria-hidden="true"
        />

        <Header overlay />

        <div className="relative z-10 flex flex-col gap-10 px-4 pb-16 pt-4 sm:px-6 lg:gap-12 lg:px-[76px] lg:pb-20 lg:pt-[104px]">
          <div>
            <div className="mt-5 lg:mt-6">
              <p className="font-sans text-xs font-medium tracking-[2.35px] text-white sm:text-sm">{copy.eyebrow}</p>
              <div className="mt-2.5 h-1 w-14 bg-brand-accent" aria-hidden="true" />
            </div>
            <h1 className="mt-4 font-heading text-[36px] font-extrabold leading-[0.96] tracking-[-1px] text-white sm:text-[52px] lg:text-[66px] lg:leading-[63px] lg:tracking-[-2px]">
              {copy.title[0]}
            </h1>
          </div>

          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center lg:gap-[63px]">
            <SelfieAvatar
              className="size-[88px] shrink-0 sm:size-[106px]"
              sizes="106px"
            />
            <p className="max-w-[36rem] font-serif text-[22px] font-normal leading-[1.15] tracking-[-0.2px] text-white sm:max-w-[40rem] sm:text-[26px] lg:max-w-[840px] lg:text-[32px] lg:leading-[36px]">
              {copy.intro[0]}
              <span className="font-display font-bold">{copy.intro[1]}</span>
              {copy.intro[2]}
            </p>
          </div>

          <div className="-mt-3 lg:-mt-4 lg:pr-[150px]">
            <div className="relative">
              <div
                className="absolute left-1.5 top-[5px] hidden h-[1.25px] w-[calc(80%+18px)] bg-white/[0.76] lg:block"
                aria-hidden="true"
              />
              <div className="flex flex-col lg:grid lg:grid-cols-5 lg:gap-[22px]">
                {copy.milestones.map((milestone, index) => (
                  <div key={milestone.year} className="relative flex gap-4 pb-8 last:pb-0 lg:flex-col lg:gap-2 lg:pb-0">
                    {index < copy.milestones.length - 1 && (
                      <div
                        className="absolute left-[5px] top-3 h-full w-[1.25px] bg-white/[0.76] lg:hidden"
                        aria-hidden="true"
                      />
                    )}
                    <div className="relative z-10 mt-1.5 size-3 shrink-0 rounded-full bg-white lg:mt-0" aria-hidden="true" />
                    <div className="flex min-w-0 flex-col gap-0.5 lg:gap-1">
                      <h2 className="font-heading text-[18px] font-bold leading-[24px] tracking-[-0.4px] text-white lg:text-[20px] lg:leading-[26px]">
                        {milestone.year}
                      </h2>
                      <p className="font-serif text-[15px] font-semibold leading-[19px] text-white lg:text-[16px] lg:leading-[20px]">
                        {milestone.title}
                      </p>
                      <p className="font-serif text-[14px] font-normal leading-[18px] tracking-[-0.1px] text-white lg:text-[15px] lg:leading-[19px]">
                        <LinkedText text={milestone.description} />
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-500">
        <div className="flex flex-col gap-16 px-4 py-14 sm:px-6 lg:gap-20 lg:px-[76px] lg:py-16">
          {copy.chapters.map((chapter, index) => (
            <article key={chapter.title} className="flex flex-col gap-6">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-16">
                <header className="lg:w-[280px] lg:shrink-0">
                  <div className="h-1.5 w-[69px] bg-brand-accent" aria-hidden="true" />
                  <h2 className="mt-5 font-heading text-[32px] font-extrabold leading-[0.98] tracking-[-1px] text-white lg:text-[40px] lg:leading-[42px]">
                    {chapter.title}
                  </h2>
                  {chapter.range ? (
                    <p className="mt-3 font-serif text-[17px] italic leading-[23px] text-white/80 lg:text-[19px]">
                      {chapter.range}
                    </p>
                  ) : null}
                </header>
                <div className="flex w-full max-w-[720px] flex-col gap-5">
                  {chapter.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="font-serif text-[17px] font-normal leading-[1.45] text-white lg:text-[19px] lg:leading-[27px]">
                      <LinkedText text={paragraph} />
                    </p>
                  ))}
                  {index === copy.chapters.length - 1 ? <VolunteerPhotos /> : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border border-white/15 bg-[#103daf]">
        <div className="flex flex-col gap-10 px-4 py-12 sm:px-6 lg:flex-row lg:items-start lg:gap-16 lg:px-[76px] lg:pb-[49px] lg:pt-8">
          <div className="lg:w-[440px] lg:shrink-0">
            <div className="h-1.5 w-[69px] bg-brand-accent" aria-hidden="true" />
            <BeliefRotator phrases={copy.beliefs} />
          </div>

          <div className="flex flex-col gap-5 lg:flex-1 lg:pt-[17px]">
            <p className="font-serif text-[18px] font-normal leading-[1.25] text-white lg:text-[21px] lg:leading-[25.5px]">
              {copy.body1}
            </p>
            <p className="font-serif text-[18px] font-normal leading-[1.25] text-white lg:text-[21px] lg:leading-[25.5px]">
              {copy.body2}
            </p>
            <p className="font-serif text-[17px] font-semibold leading-[23px] text-white lg:text-[19px]">
              <Link href="/contact" className="inline-flex min-h-11 items-center gap-3.5 underline decoration-brand-accent decoration-2 underline-offset-[3px] hover:decoration-white">
                <span className="inline-block h-1 w-[26px] origin-center -rotate-45 bg-brand-accent" aria-hidden="true" />
                {copy.tagline}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-500 px-4 py-14 sm:px-6 lg:px-[76px] lg:py-16">
        <div className="max-w-[42rem]">
          <div className="h-1.5 w-[69px] bg-brand-accent" aria-hidden="true" />
          <p className="mt-5 font-serif text-[18px] font-normal leading-[1.4] text-white lg:text-[21px]">
            {copy.close1}
          </p>
          <p className="mt-4 font-serif text-[18px] font-normal leading-[1.4] text-white lg:text-[21px]">
            {copy.close2}
          </p>
          <a
            href="https://calendly.com/bedomax"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-11 items-center justify-center bg-brand-accent px-4 py-2.5 font-sans text-[15px] font-bold text-brand-navy transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {copy.closeCta} ↗
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}
