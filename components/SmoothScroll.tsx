'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

export function SmoothScroll() {
  const pathname = usePathname()
  const isAdmin = pathname.startsWith('/admin')

  useEffect(() => {
    // Don't attach Lenis on admin pages — it hijacks wheel events and
    // prevents native overflow-y-auto scrolling inside the admin shell.
    if (isAdmin) return

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    })

    // Attach to window so we can control it globally (e.g. for scroll locking)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(window as any).lenis = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (window as any).lenis
    }
  }, [isAdmin])

  return null
}
