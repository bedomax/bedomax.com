import { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { getLocale } from "@/lib/locale"
import { messages } from "@/lib/messages"

export const metadata: Metadata = {
  title: "About Me",
  description: "Learn more about Bedo - Software Engineer, Entrepreneur, and Growth Hacker. 20 years building software, startups and ideas across Ecuador, Chile and beyond.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Me | Bedo - Software Engineer",
    description: "20 years building software, startups and ideas across Ecuador, Chile and beyond.",
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Me | Bedo - Software Engineer",
    description: "20 years building software, startups and ideas across Ecuador, Chile and beyond.",
  },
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

        <div className="relative z-10 flex flex-col gap-10 px-4 pb-16 pt-8 sm:px-6 lg:gap-12 lg:px-[76px] lg:pb-[26px] lg:pt-[139px]">
          <h1 className="max-w-[690px] font-heading text-[36px] font-extrabold leading-[0.96] tracking-[-1px] text-white sm:text-[52px] lg:text-[66px] lg:leading-[63px] lg:tracking-[-2px]">
            {copy.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center lg:gap-[63px]">
            <Image
              src="/images/about-avatar.png"
              alt="Bedo Maximiliano Cáceres"
              width={107}
              height={106}
              className="size-[88px] shrink-0 rounded-full object-cover sm:size-[106px]"
            />
            <p className="max-w-[590px] font-serif text-[22px] font-normal leading-[1.15] tracking-[-0.2px] text-white sm:text-[26px] lg:text-[32px] lg:leading-[36px]">
              <span className="lg:block">
                {copy.intro[0]}
                <span className="font-display font-bold">{copy.intro[1]}</span>
                {copy.intro[2]}
              </span>
              <span className="lg:block">{copy.intro[3]}</span>
              <span className="lg:block">{copy.intro[4]}</span>
            </p>
          </div>

          <div className="relative">
            <div
              className="absolute left-1.5 top-[5px] hidden h-[1.25px] w-[calc(75%+6px)] bg-white/[0.76] lg:block"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[22px]">
              {copy.milestones.map((milestone) => (
                <div key={milestone.year} className="flex flex-col gap-2">
                  <div className="relative z-10 size-3 rounded-full bg-white" aria-hidden="true" />
                  <h2 className="font-heading text-[22px] font-bold leading-[31px] tracking-[-0.6px] text-white lg:text-[27px]">
                    {milestone.year}
                  </h2>
                  <p className="font-serif text-[17px] font-semibold leading-[23px] text-white lg:text-[19px]">
                    {milestone.title}
                  </p>
                  <p className="font-serif text-base font-normal leading-[21.5px] tracking-[-0.13px] text-white lg:text-[18px]">
                    {milestone.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border border-white/15 bg-[#103daf]">
        <div className="flex flex-col gap-10 px-4 py-12 sm:px-6 lg:flex-row lg:items-start lg:gap-16 lg:px-[76px] lg:pb-[49px] lg:pt-8">
          <div className="lg:w-[440px] lg:shrink-0">
            <div className="h-1.5 w-[69px] bg-brand-accent" aria-hidden="true" />
            <h2 className="mt-5 font-heading text-[36px] font-extrabold leading-[0.98] tracking-[-1px] text-white sm:text-[48px] lg:text-[61px] lg:leading-[59px] lg:tracking-[-1.8px]">
              {copy.belief.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>

          <div className="flex flex-col gap-5 lg:flex-1 lg:pt-[17px]">
            <p className="font-serif text-[18px] font-normal leading-[1.25] text-white lg:text-[21px] lg:leading-[25.5px]">
              {copy.body1}
            </p>
            <p className="font-serif text-[18px] font-normal leading-[1.25] text-white lg:text-[21px] lg:leading-[25.5px]">
              {copy.body2}
            </p>
            <p className="flex items-center gap-3.5 font-serif text-[17px] font-semibold leading-[23px] text-white lg:text-[19px]">
              <span className="inline-block h-1 w-[26px] origin-center -rotate-45 bg-brand-accent" aria-hidden="true" />
              {copy.tagline}
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
