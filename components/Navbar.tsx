'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  StaggeredMenu,
  type StaggeredMenuItem,
  type StaggeredMenuSocialItem,
} from './StaggeredMenu'

// ─── Nav config ──────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'Home',       href: '/' },
  { label: 'About',      href: '/about' },
  { label: 'Gallery',    href: '/gallery' },
  { label: 'Hackathon',  href: '/hackathon' },
  { label: 'Speakers',   href: '/speakers' },
  { label: 'Partners',   href: '/partners' },
]

const STAGGERED_ITEMS: StaggeredMenuItem[] = NAV_LINKS.map(({ label, href }) => ({
  label: label.toUpperCase(),
  ariaLabel: `Go to ${label}`,
  link: href,
}))

const SOCIAL_ITEMS: StaggeredMenuSocialItem[] = [
  { label: 'Instagram', link: '#' },
  { label: 'LinkedIn',  link: '#' },
  { label: 'Twitter',   link: '#' },
]

// Shared accent — single source of truth for both navbars
const ACCENT = 'var(--color-brand)'

// Gradient layers for the StaggeredMenu slide-in panel
const MENU_COLORS = ['#0d0d1a', '#1a0a3d', '#2d1b69', ACCENT]

// ─── Component ───────────────────────────────────────────────────────────────

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll() // check on mount
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ─── Desktop Navbar (md+) ──────────────────────────────────────────── */}
      <header
        className={[
          'fixed top-0 inset-x-0 z-50 hidden md:flex items-center justify-between px-12 py-3 transition-all duration-500',
          scrolled
            ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20'
            : 'bg-transparent border-b border-transparent',
        ].join(' ')}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          <Image
            src="/logo.png"
            alt="Innovators Conclave 2026"
            width={140}
            height={40}
            className="h-12 w-auto object-contain"
            priority
          />
        </Link>

        {/* Links — uppercase + numbered to echo the StaggeredMenu style */}
        <nav className="flex items-center gap-8" aria-label="Site sections">
          {NAV_LINKS.map(({ label, href }, idx) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={[
                  'group relative flex items-center gap-1',
                  'text-[0.75rem] font-bold tracking-[0.12em] uppercase',
                  'transition-colors duration-200',
                  active ? 'text-white' : 'text-white/50 hover:text-white',
                ].join(' ')}
              >
                {/* index number — visible on hover & active, echoes staggered menu numbering */}
                <span
                  style={{ color: active ? ACCENT : undefined }}
                  className={[
                    'text-[0.65rem] font-bold tabular-nums transition-all duration-200',
                    active
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0',
                  ].join(' ')}
                  aria-hidden="true"
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {label}
                {/* animated underline */}
                <span
                  style={{ backgroundColor: ACCENT }}
                  className={[
                    'absolute -bottom-1 left-0 h-px',
                    'transition-all duration-300 ease-out',
                    active ? 'w-full' : 'w-0 group-hover:w-full',
                  ].join(' ')}
                  aria-hidden="true"
                />
              </Link>
            )
          })}
        </nav>

        {/* Register CTA */}
        <Link
          href="/register"
          className={[
            'inline-flex items-center justify-center shrink-0',
            'rounded-xs px-5 py-2.5 text-[0.75rem] font-bold tracking-widest uppercase',
            'bg-brand text-white',
            'hover:opacity-85 active:scale-95',
            'transition-all duration-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          ].join(' ')}
        >
          Register
        </Link>
      </header>

      {/* ─── Mobile Navbar (< md) ──────────────────────────────────────────── */}
      {/*
        StaggeredMenu with isFixed=true covers the full viewport.
        When closed, panel is off-screen & wrapper is pointer-events-none
        so nothing underneath is blocked.
      */}
      <div className="md:hidden">
        <StaggeredMenu
          isFixed
          items={STAGGERED_ITEMS}
          socialItems={SOCIAL_ITEMS}
          logoUrl="/logo.png"
          colors={MENU_COLORS}
          accentColor={ACCENT}
          headerBackground="#000000"
          menuButtonColor="#ffffff"
          openMenuButtonColor="#ffffff"
          position="right"
          displayItemNumbering
          displaySocials
          closeOnClickAway
        />
      </div>
    </>
  )
}

export default Navbar
