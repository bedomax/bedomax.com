import { getLocale } from "@/lib/locale"
import { messages } from "@/lib/messages"

export function Hero() {
  const copy = messages(getLocale()).hero

  return (
    <main className="relative z-10 flex flex-1 flex-col justify-center px-4 py-6 sm:px-6 lg:justify-start lg:px-[68px] lg:pb-16 lg:pt-[165px]">
      <h1 className="font-display text-[52px] font-black leading-[0.82] tracking-[-2px] text-white sm:text-[72px] sm:tracking-[-3px] lg:text-[148px] lg:leading-[122px] lg:tracking-[-5px]">
        <span className="block">{copy.line1}</span>
        <span className="block">{copy.line2}</span>
      </h1>

      <div className="lg:pl-[15px]">
        <p className="mt-4 font-sans text-[12px] leading-[18px] tracking-[2px] text-white sm:text-[13px] lg:mt-[11px] lg:text-[15px] lg:leading-[22px] lg:tracking-[2.6px]">
          {copy.eyebrow}
        </p>

        <div className="mt-4 h-1 w-[72px] bg-brand-accent lg:mt-5 lg:w-[90px]" aria-hidden="true" />

        <p className="mt-4 max-w-[18rem] font-serif text-[26px] font-normal leading-[30px] tracking-[-0.6px] text-white sm:max-w-[24rem] sm:text-[32px] sm:leading-[36px] lg:mt-4 lg:max-w-none lg:text-[48px] lg:leading-[47px] lg:tracking-[-1.15px]">
          <span className="block">
            {copy.before}
            <span className="relative inline-block">
              {copy.word}
              <span className="absolute -bottom-1 left-0 h-1 w-full bg-brand-accent" aria-hidden="true" />
            </span>
            {copy.after}
          </span>
          <span className="block">{copy.line3}</span>
          <span className="block">{copy.line4}</span>
        </p>
      </div>
    </main>
  )
}
