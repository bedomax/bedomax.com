import { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { ProjectsContent } from "@/components/projects-content"
import { getLocale } from "@/lib/locale"
import { socialMetadata } from "@/lib/seo"

export async function generateMetadata(): Promise<Metadata> {
  const locale = getLocale()
  const title = locale === "es" ? "Proyectos de legaltech y agtech" : "Legaltech and Agtech Projects"
  const description =
    locale === "es"
      ? "Productos de legaltech y agricultura que construyo ahora: Lexgo, Agrocertiva y Agrapp. Mira el trabajo y conversemos si quieres construir un producto juntos."
      : "Legaltech and agriculture products I build now, including Lexgo, Agrocertiva, and Agrapp. See the work and get in touch if you want to build together."

  return {
    title,
    description,
    alternates: {
      canonical: "/projects",
    },
    ...socialMetadata({
      title: `${title} | Bedo`,
      description,
      url: "/projects",
      locale: locale === "es" ? "es_LA" : "en_US",
    }),
  }
}

export default function ProjectsPage() {
  return (
    <div className="relative flex flex-1 flex-col overflow-x-clip bg-brand-500 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] overflow-hidden bg-brand-500 sm:h-[400px] lg:h-[428px]" aria-hidden="true">
        <Image
          src="/images/projects-volcano.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[32%_top] opacity-[0.46] mix-blend-luminosity lg:object-[center_top]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(24_71_191/0.58)_0%,rgb(24_71_191/0.36)_40%,rgb(24_71_191/0.14)_62%,#1847BF_100%)]" />
      </div>

      <Header overlay />
      <ProjectsContent />
    </div>
  )
}
