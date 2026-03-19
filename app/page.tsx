'use client'

import React, { useState } from 'react'
import { Hero } from '@/components/Hero'
import { Stats } from '@/components/Stats'
import { AboutPreview } from '@/components/AboutPreview'
import { Highlights } from '@/components/Highlights'
import { HackathonPreview } from '@/components/HackathonPreview'
import SpeakersPreview from '@/components/SpeakersPreview'
import PartnersPreview from '@/components/PartnersPreview'
import { CTA } from '@/components/CTA'
import { OpeningSequence } from '@/components/OpeningSequence'

export default function Home() {
  const [introDone, setIntroDone] = useState(false)

  // Lock scroll while intro is playing
  React.useEffect(() => {
    if (!introDone) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [introDone])

  return (
    <>
      {!introDone && <OpeningSequence onComplete={() => setIntroDone(true)} />}
      <Hero introDone={introDone} />
      <Stats />
      <div className="bg-white w-full isolate relative">
        <AboutPreview />
      </div>
      <Highlights />
      <HackathonPreview />
      <SpeakersPreview />
      <PartnersPreview />
      <CTA />
    </>
  )
}
