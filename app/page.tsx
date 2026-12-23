import { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Footer } from "@/components/footer"
import { socialMetadata } from "@/lib/seo"

const title = "Bedo - Software Engineer, Entrepreneur & Growth Hacker"
const description =
  "Software engineer in Santiago building apps and platforms. See my projects, stories, and photography, then get in touch if you want to work together now."

export const metadata: Metadata = {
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
  }),
}

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-brand-500">
      <div className="relative flex flex-1 flex-col overflow-hidden bg-brand-500">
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
      </div>
      <Footer variant="home" />
    </div>
  )
}
