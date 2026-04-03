'use client'

import React, { useState } from 'react'
import { Hero } from '@/components/home/Hero'
import { Stats } from '@/components/home/Stats'
import { AboutPreview } from '@/components/home/AboutPreview'
import { WhyAttend } from '@/components/about/WhyAttend'
import { WhoShouldAttend } from '@/components/about/WhoShouldAttend'
import { Highlights } from '@/components/home/Highlights'
import { SponsorshipSection } from '@/components/home/SponsorshipSection'
import { HackathonPreview } from '@/components/home/HackathonPreview'
import SpeakersPreview from '@/components/home/SpeakersPreview'
import PartnersPreview from '@/components/home/PartnersPreview'
import { CTA } from '@/components/CTA'
import { OpeningSequence } from '@/components/OpeningSequence'
import { PartnersShowcase } from '@/components/partners/PartnersShowcase'
import { QuickLinks } from '@/components/home/QuickLinks'

export default function Home() {
  const [introDone, setIntroDone] = useState(false)
  const [introUnmount, setIntroUnmount] = useState(false)
  const heroRef = React.useRef<HTMLDivElement>(null)
  const [showQuickLinks, setShowQuickLinks] = useState(false)

  // Lock scroll while intro is playing
  React.useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const lenis = (window as any).lenis
    if (!introDone) {
      document.body.style.overflow = 'hidden'
      if (lenis) lenis.stop()
    } else {
      document.body.style.overflow = ''
      if (lenis) lenis.start()
      
      // Force GSAP and other bounded listeners to completely recalculate layout dimensions
      // now that the vertical scrollbar has been physically restored to the browser window.
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'))
      }, 100)
    }
  }, [introDone])

  React.useEffect(() => {
    if (!introDone) {
      setShowQuickLinks(false)
      return
    }

    const heroEl = heroRef.current
    if (!heroEl) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowQuickLinks(!entry.isIntersecting)
      },
      { threshold: 0.05 }
    )

    observer.observe(heroEl)
    return () => observer.disconnect()
  }, [introDone])

  return (
    <>
      {!introUnmount && <OpeningSequence onComplete={() => {
        setIntroDone(true)
        setTimeout(() => setIntroUnmount(true), 1000)
      }} />}

      {/* Fixed quick-link sidebar — visible only on xl+ screens */}
      <QuickLinks show={introDone && showQuickLinks} />

      {/* Dark sections tagged for the QuickLinks color detector */}
      <div ref={heroRef} data-theme="dark">
        <Hero introDone={introDone} />
      </div>
      <div data-theme="dark">
        <Stats />
      </div>
      <div className="bg-white w-full isolate relative" data-theme="light">
        <AboutPreview />
      </div>
      <div data-theme="dark">
        <WhoShouldAttend preview={true} />
      </div>
      <WhyAttend preview={true} />
      <Highlights />
      <HackathonPreview />
      <SpeakersPreview />
      <PartnersPreview />
      <SponsorshipSection />
      <PartnersShowcase />
      <CTA />
    </>
  )
}

