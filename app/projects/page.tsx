import { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { ProjectsContent } from "@/components/projects-content"

export const metadata: Metadata = {
  title: "Projects",
  description: "Legaltech and agriculture products I'm working on now.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | Bedo - Software Engineer",
    description: "Legaltech and agriculture products I'm working on now.",
    url: "/projects",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Bedo - Software Engineer",
    description: "Legaltech and agriculture products I'm working on now.",
  },
}

export default function ProjectsPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-brand-500 text-white">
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
