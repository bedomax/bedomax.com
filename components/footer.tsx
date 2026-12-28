import Image from "next/image"
import { SelfieAvatar } from "@/components/selfie-avatar"

const socialLinks = [
  { name: "INSTAGRAM", href: "https://instagram.com/bedomax" },
  { name: "X", href: "https://x.com/bedomax" },
  { name: "FACEBOOK", href: "https://facebook.com/bedomax" },
  { name: "LINKEDIN", href: "https://www.linkedin.com/in/bedomax/" },
  { name: "GITHUB", href: "https://github.com/bedomax" },
  { name: "SPOTIFY", href: "https://open.spotify.com/user/bedomax" },
]

export function Footer() {
  return (
    <footer className="relative z-10 mt-12 shrink-0 bg-brand-700 px-4 py-5 sm:px-6 lg:px-[70px] lg:py-0">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:h-[92px] lg:flex-nowrap lg:gap-0">
        <SelfieAvatar className="size-10 sm:size-12 lg:size-[58px]" />

        <nav
          aria-label="Social links"
          className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:ml-[82px] lg:gap-x-[52px]"
        >
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-xs text-white/[0.64] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent sm:text-sm"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <Image
          src="/images/footer-emoji.svg"
          alt=""
          width={27}
          height={25}
          aria-hidden="true"
          className="lg:ml-auto"
        />
      </div>
    </footer>
  )
}
