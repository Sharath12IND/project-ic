'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown } from 'lucide-react'
import {
  StaggeredMenu,
  type StaggeredMenuItem,
  type StaggeredMenuSocialItem,
} from './StaggeredMenu'

// ─── Nav config ──────────────────────────────────────────────────────────────

interface NavLink {
  label: string
  href: string
  children?: { label: string; href: string }[]
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home',       href: '/' },
  { label: 'About',      href: '/about' },
  { label: 'Gallery',    href: '/gallery' },
  {
    label: 'Events',
    href: '/events',
    children: [
      { label: 'Hackathon',                 href: '/events/hackathon' },
      { label: 'The Pitch Floor',           href: '/events/pitch-floor' },
      { label: 'Startup Expo',              href: '/events/startup-expo' },
      { label: 'School Innovation Expo',    href: '/events/school-innovation' },
      { label: 'Strategic Dialogues',       href: '/events/strategic-dialogues' },
    ],
  },
  { label: 'Speakers',   href: '/speakers' },
  { label: 'Partners',   href: '/partners' },
]

// Build items for StaggeredMenu (mobile) — with group support
const STAGGERED_ITEMS: StaggeredMenuItem[] = NAV_LINKS.flatMap(({ label, href, children }) => {
  if (children) {
    return [
      // Group header
      { label: label.toUpperCase(), ariaLabel: '', link: '', isGroupHeader: true },
      // Group children (smaller)
      ...children.map((child) => ({
        label: child.label.toUpperCase(),
        ariaLabel: `Go to ${child.label}`,
        link: child.href,
        isGroupChild: true,
      })),
    ]
  }
  return [{
    label: label.toUpperCase(),
    ariaLabel: `Go to ${label}`,
    link: href,
  }]
})

// Add register at the end
STAGGERED_ITEMS.push({
  label: 'REGISTER',
  ariaLabel: 'Go to Register',
  link: '/register',
  isRegister: true,
})

const SOCIAL_ITEMS: StaggeredMenuSocialItem[] = [
  { label: 'Instagram', link: 'https://www.instagram.com/innovators_conclave/' },
  { label: 'LinkedIn',  link: 'https://www.linkedin.com/company/ic2026' },
  { label: 'Facebook',   link: 'https://www.facebook.com/innovatorsconclave/' },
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

  // Track which nav index is active for numbering
  let navIndex = 0

  return (
    <>
      {/* ─── Desktop Navbar (lg+) ──────────────────────────────────────────── */}
      <header
        className={[
          'fixed top-0 inset-x-0 z-50 hidden lg:flex items-center justify-between px-12 py-3 transition-all duration-500',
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

        {/* Links */}
        <nav className="flex items-center gap-8" aria-label="Site sections">
          {NAV_LINKS.map((item) => {
            const idx = navIndex++
            const active = item.children
              ? pathname.startsWith('/events') || pathname.startsWith('/hackathon')
              : pathname === item.href
            const hasDropdown = !!item.children

            if (hasDropdown) {
              return (
                <div key={item.href} className="relative group">
                  <button
                    className={[
                      'group/btn relative flex items-center gap-1 cursor-pointer',
                      'text-[0.75rem] font-bold tracking-[0.12em] uppercase',
                      'transition-colors duration-200 bg-transparent border-none',
                      active ? 'text-white' : 'text-white/50 hover:text-white',
                    ].join(' ')}
                    aria-haspopup="true"
                  >
                    {/* index number */}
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
                    {item.label}
                    <ChevronDown size={12} className="ml-0.5 transition-transform duration-200 group-hover:rotate-180" />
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
                  </button>

                  {/* Dropdown */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    <div className="bg-black/95 backdrop-blur-xl border border-white/10 min-w-[220px] shadow-2xl shadow-black/50">
                      {item.children!.map((child) => {
                        const childActive = pathname === child.href
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={[
                              'block px-6 py-3 text-[0.72rem] font-bold tracking-widest uppercase transition-all duration-200',
                              childActive
                                ? 'text-white bg-brand/10'
                                : 'text-white/50 hover:text-white hover:bg-white/5',
                            ].join(' ')}
                          >
                            {child.label}
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={[
                  'group relative flex items-center gap-1',
                  'text-[0.75rem] font-bold tracking-[0.12em] uppercase',
                  'transition-colors duration-200',
                  active ? 'text-white' : 'text-white/50 hover:text-white',
                ].join(' ')}
              >
                {/* index number */}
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
                {item.label}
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

      {/* ─── Mobile Navbar (< lg) ──────────────────────────────────────────── */}
      <div className="lg:hidden">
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
