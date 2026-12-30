"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { navLinks, siteConfig } from "@/lib/site"

const headerLinks = navLinks.filter((link) => link.href !== "/kontakt")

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

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          open
            ? "border-b border-line bg-paper"
            : scrolled
              ? "border-b border-line/80 bg-paper/90 backdrop-blur-md"
              : "border-b border-transparent bg-paper/75 backdrop-blur-sm"
        }`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          <Logo />

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Glavna navigacija">
            {headerLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-2 text-[0.875rem] font-medium tracking-[0.01em] no-underline transition-colors duration-200 ${
                    active ? "text-thread" : "text-ink/70 hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] origin-left rounded-full bg-thread transition-transform duration-300 ${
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
              Zakažite termin
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>

            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper lg:hidden"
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
        className={`fixed inset-0 z-40 bg-paper transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col overflow-y-auto overscroll-contain px-5 pb-10 pt-[calc(var(--header-h)+1.5rem)]">
          <nav className="flex flex-col" aria-label="Mobilna navigacija">
            {navLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  tabIndex={open ? 0 : -1}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-line py-4 font-display text-[2.1rem] leading-none no-underline transition-colors ${
                    active ? "text-thread" : "text-ink hover:text-thread"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full bg-thread transition-opacity ${
                      active ? "opacity-100" : "opacity-0"
                    }`}
                  />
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
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm text-muted">
              <a
                href={siteConfig.phoneHref}
                tabIndex={open ? 0 : -1}
                className="inline-flex min-h-11 items-center no-underline transition-colors hover:text-thread"
              >
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={siteConfig.emailHref}
                tabIndex={open ? 0 : -1}
                className="inline-flex min-h-11 items-center no-underline transition-colors hover:text-thread"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
