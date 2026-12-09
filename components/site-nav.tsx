'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/logo'

const links = [
  { href: '#top', label: 'Home' },
  { href: '#how', label: 'How it works' },
  { href: '#features', label: 'Features' },
  { href: '#recommendations', label: 'Recommendations' },
]

export function SiteNav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#top')

  useEffect(() => {
    const onScroll = () => {
      let current = '#top'
      for (const { href } of links) {
        const el = document.querySelector(href)
        if (el && el.getBoundingClientRect().top <= 120) current = href
      }
      setActive(current)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#04140D] px-3 py-2">
      <nav
        aria-label="Main"
        className="mx-auto flex max-h-[calc(100svh-1.5rem)] max-w-6xl flex-col overflow-y-auto rounded-2xl border border-border bg-[#04140D] px-4 py-2 shadow-lg md:flex-row md:items-center md:justify-between"
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            type="button"
            className="flex size-12 items-center justify-center rounded-lg border border-border text-foreground md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
        <div
          id="mobile-menu"
          className={`${open ? 'flex' : 'hidden'} flex-col gap-1 pt-3 md:flex md:flex-row md:items-center md:gap-2 md:pt-0`}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={active === link.href ? 'location' : undefined}
              className="flex min-h-12 items-center rounded-lg px-3 text-base font-semibold text-muted-foreground transition-colors hover:text-foreground aria-[current]:bg-primary/15 aria-[current]:text-primary md:min-h-10 md:text-sm"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/dashboard"
            className="mt-2 flex min-h-12 items-center justify-center rounded-full bg-primary px-4 text-sm md:min-h-10 font-bold text-primary-foreground md:mt-0"
          >
            Open dashboard
          </a>
        </div>
      </nav>
    </header>
  )
}
