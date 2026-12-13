import Image from "next/image"

const socialLinks = [
  { name: "INSTAGRAM", href: "https://instagram.com/bedomax" },
  { name: "X", href: "https://x.com/bedomax" },
  { name: "FACEBOOK", href: "https://facebook.com/bedomax" },
  { name: "LINKEDIN", href: "https://www.linkedin.com/in/bedomax/" },
  { name: "GITHUB", href: "https://github.com/bedomax" },
  { name: "SPOTIFY", href: "https://open.spotify.com/user/bedomax" },
]

type FooterProps = {
  variant?: "home" | "default"
}

export function Footer({ variant = "default" }: FooterProps) {
  const home = variant === "home"

  return (
    <footer
      className={
        home
          ? "relative z-10 shrink-0 bg-brand-500 px-4 py-5 sm:px-6 lg:px-[70px] lg:py-0"
          : "relative z-10 bg-brand-700 px-4 py-5 sm:px-6 md:px-14"
      }
    >
      <div
        className={
          home
            ? "flex flex-wrap items-center gap-x-6 gap-y-4 lg:h-[92px] lg:flex-nowrap lg:gap-0"
            : "flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-10 md:gap-x-14"
        }
      >
        <Image
          src="/images/avatar.png"
          alt="Bedo Maximiliano Cáceres"
          width={58}
          height={58}
          className={home ? "size-10 rounded-full sm:size-12 lg:size-[58px]" : "size-10 rounded-full sm:size-12"}
        />

        <nav
          aria-label="Social links"
          className={
            home
              ? "flex flex-1 flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 lg:ml-[82px] lg:gap-x-[52px]"
              : "flex flex-1 flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 md:gap-x-12"
          }
        >
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent ${
                home ? "text-xs text-white/[0.64] sm:text-sm" : "text-xs text-white/50 sm:text-sm"
              }`}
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
          className={home ? "lg:ml-auto" : undefined}
        />
      </div>
    </footer>
  )
}
