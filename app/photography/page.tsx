import { Metadata } from "next"
import { Header } from "@/components/header"
import { PhotographyContent } from "@/components/photography-content"
import { photos } from "@/lib/photography"
import { socialMetadata } from "@/lib/seo"

const title = "Mountain and City Photography"
const description =
  "Photographs from mountains, cities, and travel. Pause to keep the moment, open a photo to read the story behind it, and follow more work on Instagram."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/photography",
  },
  ...socialMetadata({
    title: `${title} | Bedo - Software Engineer`,
    description,
    url: "/photography",
  }),
}

export default function PhotographyPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-brand-500 text-white">
      <Header overlay />
      <PhotographyContent photos={photos} />
    </div>
  )
}
