import Link from "next/link"

type LogoProps = {
  className?: string
  light?: boolean
}

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="20" cy="20" r="18.25" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M11.5 26.5V14.8l8.5 7.6 8.5-7.6v11.7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28.5 27c3.1 1.3 5 3.8 5.3 7.1"
        stroke="var(--thread)"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="34" cy="34.6" r="1.5" fill="var(--thread)" />
    </svg>
  )
}

export function Logo({ className = "", light = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 no-underline ${
        light ? "text-paper" : "text-ink"
      } ${className}`}
      aria-label="Mia handmade — početna"
    >
      <LogoMark className="h-9 w-9 shrink-0 transition-transform duration-500 group-hover:rotate-[-8deg]" />
      <span className="font-display text-[1.55rem] leading-none tracking-[-0.01em]">
        Mia <em className="italic">handmade</em>
      </span>
    </Link>
  )
}
