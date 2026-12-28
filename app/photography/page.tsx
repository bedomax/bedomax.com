import { Metadata } from "next"
import { Header } from "@/components/header"
import { PhotographyContent } from "@/components/photography-content"
import { getLocale } from "@/lib/locale"
import { photos } from "@/lib/photography"
import { socialMetadata } from "@/lib/seo"

export async function generateMetadata(): Promise<Metadata> {
  const locale = getLocale()
  const title = locale === "es" ? "Fotografía de montaña, escalada, ciudad y murales" : "Mountain, Climbing, City, and Mural Photography"
  const description =
    locale === "es"
      ? "Fotos de montañas, escalada, ciudades, murales y personas. Detente a guardar el momento, abre una foto para leer su historia y sigue más trabajo de Bedo en Instagram ahora."
      : "Photographs from mountains, climbing, cities, murals, and people. Pause to keep the moment, open a photo to read the story behind it, and follow more work on Instagram."

  return {
    title,
    description,
    alternates: {
      canonical: "/photography",
    },
    ...socialMetadata({
      title: `${title} | Bedo`,
      description,
      url: "/photography",
      locale: locale === "es" ? "es_LA" : "en_US",
    }),
  }
}

export default function PhotographyPage() {
  return (
    <div className="relative flex flex-1 flex-col overflow-x-clip bg-brand-500 text-white">
      <Header overlay />
      <PhotographyContent photos={photos} />
    </div>
  )
}
