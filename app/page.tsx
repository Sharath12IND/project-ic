'use client'

import React, { useState } from 'react'
import { Hero } from '@/components/Hero'
import { Stats } from '@/components/Stats'
import { AboutPreview } from '@/components/AboutPreview'
import { WhoShouldAttend } from '@/components/WhoShouldAttend'
import { WhyAttend } from '@/components/WhyAttend'
import { Highlights } from '@/components/Highlights'
import { HackathonPreview } from '@/components/HackathonPreview'
import SpeakersPreview from '@/components/SpeakersPreview'
import PartnersPreview from '@/components/PartnersPreview'
import { CTA } from '@/components/CTA'
import { OpeningSequence } from '@/components/OpeningSequence'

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
      <WhoShouldAttend />
      <WhyAttend />
      <Highlights />
      <HackathonPreview />
      <SpeakersPreview />
      <PartnersPreview />
      <CTA />
    </>
  )
}
