import type { ServiceSketch as SketchVariant } from "@/lib/site"

type ServiceSketchProps = {
  variant: SketchVariant
  alt: string
  className?: string
}

export function ServiceSketch({ variant, alt, className = "" }: ServiceSketchProps) {
  if (variant === "prepravke") {
    return (
      <svg
        role="img"
        aria-label={alt}
        viewBox="0 0 400 500"
        className={`block h-full w-full ${className}`}
      >
        <rect width="400" height="500" fill="var(--color-stone)" />
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="text-graphite">
          <path d="M120 82 H280 V108 H120 Z" strokeWidth="1.25" />
          <path d="M120 108 L112 225 L118 450 H184 L200 290 L216 450 H282 L288 225 L280 108" strokeWidth="1.25" />
          <path d="M200 108 V190 Q200 210 186 216" strokeWidth="1.25" />
          <path d="M150 108 V82 M250 108 V82" strokeWidth="1.25" />
          <path d="M64 84 H118 M282 84 H336" strokeWidth="1" />
          <path d="M56 220 H112 M288 220 H344" strokeWidth="1" />
          <path d="M92 450 H118 M282 450 H308" strokeWidth="1" />
        </g>
        <g fill="none" stroke="currentColor" strokeWidth="1.25" strokeDasharray="5 4" className="text-baize">
          <path d="M120 108 H280" />
          <path d="M118 438 H184 M216 438 H282" />
          <path d="M160 180 H240" />
        </g>
        <g fill="none" stroke="currentColor" strokeWidth="1.25" className="text-baize">
          <path d="M108 155 H94 M100 149 L94 155 L100 161" />
          <path d="M292 155 H306 M300 149 L306 155 L300 161" />
          <path d="M150 468 V448 M144 454 L150 448 L156 454" />
          <path d="M250 468 V448 M244 454 L250 448 L256 454" />
        </g>
        <g fill="currentColor" className="text-graphite">
          <path d="M112 225 l-7 -4 v8 Z" />
          <path d="M288 225 l7 -4 v8 Z" />
          <path d="M118 384 l-7 -4 v8 Z" />
          <path d="M282 384 l7 -4 v8 Z" />
        </g>
        <g fill="currentColor" className="text-graphite" style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.04em" }}>
          <text x="30" y="88">struk</text>
          <text x="30" y="224">bok</text>
          <text x="304" y="472">dužina</text>
        </g>
      </svg>
    )
  }

  return (
    <svg
      role="img"
      aria-label={alt}
      viewBox="0 0 400 500"
      className={`block h-full w-full ${className}`}
    >
      <defs>
        <pattern id="costume-weave" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="var(--color-baize)" />
          <path d="M0 2 H8 M0 6 H8" stroke="var(--color-stone)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="500" fill="var(--color-stone)" />
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="text-graphite">
        <path d="M164 108 L112 130 L100 360 L136 368 L150 200" strokeWidth="1.25" />
        <path d="M236 108 L288 130 L300 360 L264 368 L250 200" strokeWidth="1.25" />
        <path d="M164 108 L200 96 L236 108 L250 200 L246 430 H154 L150 200 Z" strokeWidth="1.25" />
        <path d="M200 96 L176 130 L200 176 L224 130 Z" strokeWidth="1.25" />
        <path d="M200 176 V430" strokeWidth="1" />
        <circle cx="200" cy="224" r="4" strokeWidth="1.25" />
        <circle cx="200" cy="268" r="4" strokeWidth="1.25" />
        <circle cx="200" cy="312" r="4" strokeWidth="1.25" />
        <path d="M112 130 L100 360 M288 130 L300 360" strokeWidth="1" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.25" strokeDasharray="5 4" className="text-baize">
        <path d="M154 322 H246" />
        <path d="M158 258 H186 M214 258 H242" />
        <path d="M200 176 V430" />
      </g>
      <g fill="currentColor" className="text-graphite">
        <path d="M150 252 l-7 -4 v8 Z" />
        <path d="M250 252 l7 -4 v8 Z" />
        <path d="M154 384 l-7 -4 v8 Z" />
        <path d="M246 384 l7 -4 v8 Z" />
      </g>
      <rect x="30" y="34" width="64" height="64" fill="url(#costume-weave)" stroke="var(--color-graphite)" strokeWidth="1.25" />
      <path d="M94 66 H112" fill="none" stroke="currentColor" strokeWidth="1" className="text-graphite" />
      <text x="30" y="118" fill="currentColor" className="text-graphite" style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.04em" }}>
        skica
      </text>
      <text x="308" y="326" fill="currentColor" className="text-graphite" style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.04em" }}>
        struk
      </text>
    </svg>
  )
}
