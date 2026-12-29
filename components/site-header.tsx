"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { navLinks, siteConfig } from "@/lib/site"

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const [lastPathname, setLastPathname] = useState(pathname)
  if (lastPathname !== pathname) {
    setLastPathname(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return

    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const getFocusables = () => {
      const items: HTMLElement[] = []
      if (toggleRef.current) items.push(toggleRef.current)
      const menu = menuRef.current
      if (menu) {
        items.push(...Array.from(menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")))
      }
      return items
    }

    let cancelled = false
    const focusTimer = window.setTimeout(() => {
      if (cancelled) return
      const firstLink = menuRef.current?.querySelector<HTMLElement>("a[href]")
      ;(firstLink ?? menuRef.current)?.focus()
    }, 60)

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== "Tab") return
      const items = getFocusables()
      if (items.length === 0) return
      const currentIndex = items.indexOf(document.activeElement as HTMLElement)
      const nextIndex = event.shiftKey ? currentIndex - 1 : currentIndex + 1
      if (currentIndex === -1 || nextIndex < 0 || nextIndex >= items.length) {
        event.preventDefault()
        items[event.shiftKey ? items.length - 1 : 0]?.focus()
      }
    }

    window.addEventListener("keydown", onKey)
    return () => {
      cancelled = true
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)

  const overHero = pathname === "/" && !scrolled && !open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          open
            ? "border-b border-line bg-bone"
            : scrolled
              ? "border-b border-line/80 bg-bone/90 backdrop-blur-md"
              : overHero
                ? "border-b border-line bg-bone/95 backdrop-blur-md lg:border-transparent lg:bg-transparent lg:backdrop-blur-none"
                : "border-b border-line bg-bone/95 backdrop-blur-md"
        }`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          <Logo className={overHero ? "text-ink lg:text-bone" : ""} />

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Glavna navigacija">
            {navLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[0.8rem] font-medium tracking-[0.02em] no-underline transition-colors duration-200 ${
                    overHero
                      ? active
                        ? "text-bone"
                        : "text-bone/70 hover:text-bone"
                      : active
                        ? "text-oxblood"
                        : "text-ink/80 hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-px origin-left transition-transform duration-300 ${
                      overHero ? "bg-brass" : "bg-oxblood"
                    } ${active ? "scale-x-100" : "scale-x-0"}`}
                  />
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/kontakt"
              className="btn btn-primary hidden !min-h-[2.65rem] !px-4 !text-[0.64rem] lg:inline-flex"
            >
              Zakažite termin
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>

            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center border border-ink/25 text-ink transition-colors hover:bg-ink hover:text-bone lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Zatvori meni" : "Otvori meni"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? (
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-navigation"
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
        aria-label={open ? "Meni" : undefined}
        tabIndex={-1}
        className={`fixed inset-0 z-40 bg-bone transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 pb-10 pt-[calc(var(--header-h)+2rem)]">
          <nav className="flex flex-col" aria-label="Mobilna navigacija">
            {navLinks.map((link, index) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  tabIndex={open ? 0 : -1}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-baseline justify-between border-b border-line py-4 font-display text-[2rem] leading-none no-underline transition-colors ${
                    active ? "text-oxblood" : "text-ink hover:text-oxblood"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[0.62rem] tracking-[0.15em] text-muted">
                    0{index + 1}
                  </span>
                </Link>
              )
            })}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/kontakt"
              tabIndex={open ? 0 : -1}
              className="btn btn-primary w-full"
            >
              Zakažite termin
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted">
              <a href={siteConfig.phoneHref} tabIndex={open ? 0 : -1} className="no-underline hover:text-oxblood">
                {siteConfig.phoneDisplay}
              </a>
              <a href={siteConfig.emailHref} tabIndex={open ? 0 : -1} className="no-underline hover:text-oxblood">
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
