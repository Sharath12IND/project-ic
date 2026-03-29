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

export default function Home() {
  const [introDone, setIntroDone] = useState(false)
  const [introUnmount, setIntroUnmount] = useState(false)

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

  return (
    <>
      {!introUnmount && <OpeningSequence onComplete={() => {
        setIntroDone(true)
        setTimeout(() => setIntroUnmount(true), 1000)
      }} />}
      <Hero introDone={introDone} />
      <Stats />
      <div className="bg-white w-full isolate relative">
        <AboutPreview />
      </div>
      <WhoShouldAttend preview={true} />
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
