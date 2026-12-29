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
      <circle cx="20" cy="20" r="18.25" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M11.5 26.5V14.8l8.5 7.6 8.5-7.6v11.7"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 29.2h11"
        stroke="#B58B58"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="1.5 3.2"
      />
    </svg>
  )
}

export function Logo({ className = "", light = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 no-underline ${
        light ? "text-bone" : "text-ink"
      } ${className}`}
      aria-label="Mia handmade — početna"
    >
      <LogoMark className="h-8 w-8 shrink-0 transition-transform duration-500 group-hover:rotate-[-8deg]" />
      <span className="font-display text-[1.45rem] leading-none tracking-[-0.02em]">
        Mia <em className="font-light italic">handmade</em>
      </span>
    </Link>
  )
}
