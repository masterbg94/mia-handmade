"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { InstagramIcon } from "@/components/icons"
import { siteConfig, siteLinks } from "@/lib/site"

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const lastScrollY = useRef(0)
  const openRef = useRef(false)

  useEffect(() => {
    openRef.current = open
  }, [open])

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updateMotion = () => setReducedMotion(motionQuery.matches)
    updateMotion()
    motionQuery.addEventListener("change", updateMotion)
    return () => motionQuery.removeEventListener("change", updateMotion)
  }, [])

  useEffect(() => {
    let raf = 0
    lastScrollY.current = window.scrollY

    const update = () => {
      raf = 0
      const y = window.scrollY
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const value = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0
      doc.style.setProperty("--scroll-progress", String(value))

      if (Math.abs(y - lastScrollY.current) < 4) return
      setHidden(y > 120 && y > lastScrollY.current && !openRef.current)
      lastScrollY.current = y
    }

    const onScroll = () => {
      if (raf) return
      raf = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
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
        items.push(
          ...Array.from(
            menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
          ),
        )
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

  const headerHidden = hidden && !open && !reducedMotion

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-line bg-chalk transition-transform duration-200 ease-out ${
          headerHidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          <Logo />

          <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Glavna navigacija">
            {siteLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-2 text-[0.925rem] font-medium tracking-[0.01em] no-underline transition-colors duration-200 ${
                    active ? "text-graphite" : "text-muted hover:text-graphite"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-1 h-[2px] origin-left bg-baize transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                    }`}
                  />
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/kontakt"
              aria-current={pathname === "/kontakt" ? "page" : undefined}
              className="btn btn-primary hidden !min-h-[2.75rem] !px-5 lg:inline-flex"
            >
              Zakaži termin
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </Link>

            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center border border-line-control text-graphite transition-colors hover:border-baize hover:bg-baize hover:text-chalk lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Zatvori meni" : "Otvori meni"}
              onClick={() => {
                const next = !open
                setOpen(next)
                if (next) setHidden(false)
              }}
            >
              {open ? (
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <span className="header-progress" aria-hidden="true" />
      </header>

      <div
        ref={menuRef}
        id="mobile-navigation"
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
        aria-label={open ? "Meni" : undefined}
        tabIndex={-1}
        className={`fixed inset-0 z-40 bg-chalk transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col overflow-y-auto overscroll-contain px-5 pb-10 pt-[calc(var(--header-h)+1.5rem)]">
          <nav className="flex flex-col" aria-label="Mobilna navigacija">
            {siteLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  tabIndex={open ? 0 : -1}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-line py-4 font-display text-[2rem] leading-none no-underline transition-colors ${
                    active ? "text-baize" : "text-graphite hover:text-baize"
                  }`}
                >
                  {link.label}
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
              Zakaži termin
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <div className="flex flex-col gap-1 pt-2 text-sm text-muted">
              <a
                href={siteConfig.phoneHref}
                tabIndex={open ? 0 : -1}
                className="inline-flex min-h-11 items-center no-underline transition-colors hover:text-baize"
              >
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={siteConfig.emailHref}
                tabIndex={open ? 0 : -1}
                className="inline-flex min-h-11 items-center break-all no-underline transition-colors hover:text-baize"
              >
                {siteConfig.email}
              </a>
              {siteConfig.instagramUrl ? (
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={open ? 0 : -1}
                  className="inline-flex min-h-11 items-center gap-2 no-underline transition-colors hover:text-baize"
                >
                  <InstagramIcon className="h-4 w-4" />
                  @{siteConfig.instagramHandle}
                </a>
              ) : null}
              <span className="py-2 text-sm leading-relaxed">{siteConfig.postalAddress}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
