import { Metadata } from "next"
import { Header } from "@/components/header"
import { PhotographyContent } from "@/components/photography-content"

export const metadata: Metadata = {
  title: "Photography",
  description: "Places, light, and the moments in between.",
  alternates: {
    canonical: "/photography",
  },
  openGraph: {
    title: "Photography | Bedo - Software Engineer",
    description: "Places, light, and the moments in between.",
    url: "/photography",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Photography | Bedo - Software Engineer",
    description: "Places, light, and the moments in between.",
  },
}

export default function PhotographyPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-brand-500 text-white">
      <Header overlay />
      <PhotographyContent />
    </div>
  )
}
