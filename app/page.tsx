import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Footer } from "@/components/footer"
import { getAllPosts } from "@/lib/blog"
import { getLocale } from "@/lib/locale"
import { messages } from "@/lib/messages"
import { socialMetadata } from "@/lib/seo"

const CALENDLY_URL = "https://calendly.com/bedomax"

export async function generateMetadata(): Promise<Metadata> {
  const locale = getLocale()
  const title =
    locale === "es"
      ? "Bedo - Software, productos con IA y asesoría"
      : "Bedo - Software, AI products, and advisory"
  const description =
    locale === "es"
      ? "Construyo software y productos con IA. Lee el blog, mira los proyectos y agenda una reunión si quieres revisar lo que estás armando."
      : "I build software and AI products. Read the blog, see the projects, and book a meeting if you want to review what you are building."

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: "/",
    },
    ...socialMetadata({
      title,
      description,
      url: "/",
      locale: locale === "es" ? "es_LA" : "en_US",
    }),
  }
}

export default async function Home() {
  const locale = getLocale()
  const copy = messages(locale).hero
  const latest = (await getAllPosts())[0]
  const latestTitle = latest
    ? locale === "es" && latest.titleEs
      ? latest.titleEs
      : latest.title
    : null

  return (
    <div className="relative flex min-h-screen flex-col bg-brand-500">
      <section className="relative flex min-h-screen flex-col overflow-hidden bg-brand-500">
        <Image
          src="/images/hero-background.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover mix-blend-luminosity"
        />
        <Header overlay />
        <Hero />
      </section>

      <section className="relative overflow-hidden border-t border-white/15 bg-brand-500 px-4 py-14 sm:px-6 lg:px-[68px] lg:py-20">
        <Image
          src="/images/advisory-background.jpg"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none hidden object-cover object-right sm:block"
        />
        <div
          className="pointer-events-none absolute inset-0 hidden bg-brand-500/42 sm:block sm:bg-[linear-gradient(to_right,rgb(24_71_191/0.55)_0%,rgb(24_71_191/0.22)_48%,rgb(24_71_191/0)_100%)] lg:bg-[linear-gradient(to_right,rgb(24_71_191/0.52)_0%,rgb(24_71_191/0.22)_42%,rgb(24_71_191/0.02)_68%,rgb(24_71_191/0)_100%)]"
          aria-hidden="true"
        />
        <div className="relative z-10">
          <div className="h-1 w-[72px] bg-brand-accent" aria-hidden="true" />
          <h2 className="mt-5 max-w-[40rem] font-heading text-[32px] font-extrabold leading-[1.05] tracking-[-1px] text-white sm:text-[40px] lg:text-[48px]">
            {copy.advisoryTitle}
          </h2>
          <p className="mt-5 max-w-[42rem] font-serif text-[18px] leading-[1.45] text-white sm:text-[20px]">
            {copy.advisoryBody}
          </p>
          <div className="mt-8 flex flex-col items-start gap-4">
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center justify-center bg-brand-accent px-4 py-2.5 font-sans text-[15px] font-bold text-brand-navy transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {copy.advisoryCta}
            </Link>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center px-1 font-sans text-[15px] font-bold text-white underline decoration-brand-accent decoration-2 underline-offset-[3px] hover:decoration-white"
            >
              {copy.advisoryAlt} ↗
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-white/15 bg-brand-500 px-4 py-14 sm:px-6 lg:px-[68px] lg:py-20">
        <h2 className="font-heading text-[28px] font-extrabold leading-none tracking-[-0.8px] text-white sm:text-[36px]">
          {copy.nowTitle}
        </h2>
        <p className="mt-5 max-w-[42rem] font-serif text-[18px] leading-[1.45] text-white sm:text-[20px]">
          {copy.nowIntro}
        </p>
        <ul className="mt-8 flex max-w-[42rem] flex-col gap-5">
          <li>
            <Link href="/projects" className="inline-flex min-h-11 items-center font-serif text-[18px] leading-[1.4] text-white underline decoration-brand-accent decoration-2 underline-offset-[3px] hover:decoration-white sm:text-[20px]">
              {copy.nowProjects}
            </Link>
          </li>
          <li>
            <Link href="/blog" className="inline-flex min-h-11 items-center font-serif text-[18px] leading-[1.4] text-white underline decoration-brand-accent decoration-2 underline-offset-[3px] hover:decoration-white sm:text-[20px]">
              {copy.nowBlog}
            </Link>
            {latest && latestTitle ? (
              <p className="mt-2 font-serif text-[16px] leading-6 text-white/85">
                {copy.latestPost}:{" "}
                <Link href={`/blog/${latest.slug}`} className="inline-flex min-h-11 items-center underline decoration-brand-accent decoration-2 underline-offset-[3px] hover:decoration-white">
                  {latestTitle}
                </Link>
              </p>
            ) : null}
          </li>
          <li>
            <Link href="/photography" className="inline-flex min-h-11 items-center font-serif text-[18px] leading-[1.4] text-white underline decoration-brand-accent decoration-2 underline-offset-[3px] hover:decoration-white sm:text-[20px]">
              {copy.nowPhoto}
            </Link>
          </li>
        </ul>
      </section>

      <Footer variant="home" />
    </div>
  )
}
