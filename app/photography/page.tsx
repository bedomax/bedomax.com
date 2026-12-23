import { Metadata } from "next"
import { Header } from "@/components/header"
import { PhotographyContent } from "@/components/photography-content"
import { getPhotoPage, PHOTO_PAGE_SIZE } from "@/lib/photography"

export const metadata: Metadata = {
  title: "Photography",
  description: "Pause to keep the moment.",
  alternates: {
    canonical: "/photography",
  },
  openGraph: {
    title: "Photography | Bedo - Software Engineer",
    description: "Pause to keep the moment.",
    url: "/photography",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Photography | Bedo - Software Engineer",
    description: "Pause to keep the moment.",
  },
}

export default function PhotographyPage() {
  const initialPage = getPhotoPage("all", 0, PHOTO_PAGE_SIZE)

  return (
    <div className="relative min-h-screen overflow-x-clip bg-brand-500 text-white">
      <Header overlay />
      <PhotographyContent initialPage={initialPage} />
    </div>
  )
}
