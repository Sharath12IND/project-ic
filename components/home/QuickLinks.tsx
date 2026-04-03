'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

const LINKS = [
  { label: 'Hackathon',           href: '/events/hackathon' },
  { label: 'The Pitch Floor',     href: '/events/pitch-floor' },
  { label: 'Startup Expo',        href: '/events/startup-expo' },
  { label: 'School Innovation',   href: '/events/school-innovation' },
  { label: 'Strategic Dialogues', href: '/events/strategic-dialogues' },
]

/**
 * Fixed quick-link sidebar for the home page.
 *
 * **Theme switching** – We sample a small pixel area behind the sidebar to
 * detect whether the background is dark or light.  If the computed luminance
 * is < 0.45 we render white text; otherwise black text.  The detection runs
 * via `IntersectionObserver` on sentinel elements injected into known dark
 * sections by the parent page (data-theme="dark" attribute on sections).
 *
 * Simpler approach: we poll the element behind the center of our sidebar
 * every 200ms via `document.elementFromPoint`, sample the section, and
 * check if it (or an ancestor) has `data-theme="dark"`.
 */
export function QuickLinks({ show = true }: { show?: boolean }) {
  const navRef = useRef<HTMLElement>(null)
  const [isDark, setIsDark] = useState(true) // start dark (hero)

  useEffect(() => {
    if (!show) return

    let raf: number
    const check = () => {
      if (!navRef.current) return
      const rect = navRef.current.getBoundingClientRect()
      // Sample a point at the vertical center of the sidebar, 20px to its left
      const sampleX = rect.left - 20
      const sampleY = rect.top + rect.height / 2

      const el = document.elementFromPoint(sampleX, sampleY)
      if (!el) return

      // Walk up to find closest section with a data-theme or bg class
      const section = el.closest('[data-theme]')
      if (section) {
        setIsDark(section.getAttribute('data-theme') === 'dark')
      } else {
        // Fallback: check computed background color
        let node: HTMLElement | null = el as HTMLElement
        while (node && node !== document.body) {
          const bg = getComputedStyle(node).backgroundColor
          if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
            // Parse RGB
            const match = bg.match(/\d+/g)
            if (match) {
              const [r, g, b] = match.map(Number)
              const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
              setIsDark(luminance < 0.45)
            }
            break
          }
          node = node.parentElement
        }
      }
    }

    // Run check on scroll (throttled via rAF)
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(check)
    }

    // Initial check
    setTimeout(check, 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          ref={navRef}
          className="fixed right-0 top-20 z-40 hidden lg:flex flex-col items-stretch"
          aria-label="Quick event links"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{
            backgroundColor: isDark ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.35)',
            transition: 'background-color 0.5s ease',
          }}
        >
          {LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-center gap-2 px-4 py-2.5 text-[0.6rem] font-bold tracking-[0.12em] uppercase transition-transform duration-300 relative border-b"
              style={{
                color: isDark ? 'rgba(255,255,255,0.75)' : 'rgba(0,0,0,0.55)',
                borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
                textShadow: isDark
                  ? '0 1px 4px rgba(0,0,0,0.8)'
                  : '0 1px 3px rgba(255,255,255,0.7)',
                transitionDelay: `${i * 30}ms`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#fff'
                e.currentTarget.style.backgroundColor = 'var(--color-brand)'
                e.currentTarget.style.textShadow = 'none'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = isDark ? 'rgba(255,255,255,0.75)' : 'rgba(0,0,0,0.55)'
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.textShadow = isDark
                  ? '0 1px 4px rgba(0,0,0,0.8)'
                  : '0 1px 3px rgba(255,255,255,0.7)'
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-300 group-hover:scale-125 bg-brand group-hover:bg-white"
              />
              {link.label}
              <Plus
                size={9}
                className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300 shrink-0"
              />
            </Link>
          ))}
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
