import { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { ProjectsContent } from "@/components/projects-content"

export const metadata: Metadata = {
  title: "Projects",
  description: "A selection of products, experiments and businesses I've helped bring to life.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | Bedo - Software Engineer",
    description: "A selection of products, experiments and businesses I've helped bring to life.",
    url: "/projects",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Bedo - Software Engineer",
    description: "A selection of products, experiments and businesses I've helped bring to life.",
  },
}

export default function ProjectsPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-brand-500 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden bg-brand-500" aria-hidden="true">
        <Image
          src="/images/hero-background.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1847bf]/10 via-[56%] to-brand-500" />
      </div>

      <Header overlay />
      <ProjectsContent />
    </div>
  )
}
