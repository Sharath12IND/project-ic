'use client'

import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const GRID_IMAGES = Array.from({ length: 16 }, (_, i) => `/stats-images/${i + 1}.jpg`)

function GridItem({ src }: { src: string }) {
  return (
    <figure
      className="grid__item relative z-10 w-full"
      style={{
        margin: 0,
        perspective: '800px',
        willChange: 'transform, opacity',
      }}
    >
      <div
        className="grid__item-imgwrap relative w-full overflow-hidden rounded-[4px]"
        style={{
          aspectRatio: '1.2',
          transformStyle: 'preserve-3d',
          willChange: 'filter',
        }}
      >
        <div
          className="grid__item-img absolute top-[-10px] left-[-10px] w-[calc(100%+20px)] h-[calc(100%+20px)]"
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: 'cover',
            backgroundPosition: '50% 20%',
            backfaceVisibility: 'hidden',
            willChange: 'transform',
          }}
        />
      </div>
    </figure>
  )
}

function GridText({ label, value, highlight = false, baseSize = "11vw" }: { label: string; value: string; highlight?: boolean; baseSize?: string }) {
  return (
    <div
      className="stats-text uppercase flex items-center justify-center gap-2 md:gap-4 whitespace-nowrap z-0 relative pointer-events-none"
      style={{
        fontSize: `clamp(1.5rem, ${baseSize}, 10rem)`,
        lineHeight: 0.8,
        gridColumn: '1 / -1',
        margin: '15vh 0',
      }}
    >
      <span className={`word font-black ${highlight ? 'text-brand' : 'text-white'}`}>{value}</span>
      <span className="word font-light tracking-tight text-white/90">{label}</span>
    </div>
  )
}

export function Stats() {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // 1. Grid Image Animations
      const gridImages = gsap.utils.toArray<HTMLElement>('.grid__item-imgwrap')

      const isLeftSide = (element: HTMLElement) => {
        const elementCenter = element.getBoundingClientRect().left + element.offsetWidth / 2
        const viewportCenter = window.innerWidth / 2
        return elementCenter < viewportCenter
      }

      gridImages.forEach((imageWrap) => {
        const imgEl = imageWrap.querySelector('.grid__item-img') as HTMLElement
        const leftSide = isLeftSide(imageWrap)

        gsap.timeline({
          scrollTrigger: {
            trigger: imageWrap,
            start: 'top bottom+=10%',
            end: 'bottom top-=25%',
            scrub: true,
          }
        })
        .from(imageWrap, {
          startAt: { filter: 'blur(0px) brightness(100%) contrast(100%)' },
          z: 300,
          rotateX: 70,
          rotateZ: leftSide ? 5 : -5,
          xPercent: leftSide ? -40 : 40,
          skewX: leftSide ? -20 : 20,
          yPercent: 100,
          filter: 'blur(7px) brightness(0%) contrast(400%)',
          ease: 'sine',
        })
        .to(imageWrap, {
          z: 300,
          rotateX: -50,
          rotateZ: leftSide ? -1 : 1,
          xPercent: leftSide ? -20 : 20,
          skewX: leftSide ? 10 : -10,
          filter: 'blur(4px) brightness(0%) contrast(500%)',
          ease: 'sine.in',
        })
        .from(imgEl, {
          scaleY: 1.8,
          ease: 'sine',
        }, 0)
        .to(imgEl, {
          scaleY: 1.8,
          ease: 'sine.in'
        }, '>')
      })

      // 2. Giant Text Animations
      const textElements = gsap.utils.toArray<HTMLElement>('.stats-text')

      textElements.forEach((textEl) => {
        const words = textEl.querySelectorAll('.word')

        gsap.timeline({
          scrollTrigger: {
            trigger: textEl,
            start: 'top bottom',
            end: 'center center-=25%',
            scrub: true,
          }
        })
        .from(words, {
          ease: 'sine',
          yPercent: 300,
          autoAlpha: 0,
          stagger: {
            each: 0.04,
            from: 'center'
          }
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative w-full bg-[#000] overflow-hidden">
      {/* 
        The actual Staggered3DGrid class structure replicates a narrow dual-column grid
        with text interspersed that overlaps out of the bounds.
      */}
      <div 
        className="w-full max-w-[500px] lg:max-w-[700px] mx-auto grid grid-cols-2 gap-8 relative pb-24"
        style={{ paddingTop: '20vh', marginTop: '10vh', marginBottom: '20vh' }}
      >
        <GridItem src={GRID_IMAGES[0]} />
        <GridItem src={GRID_IMAGES[1]} />
        <GridItem src={GRID_IMAGES[13]} />
        <GridItem src={GRID_IMAGES[14]} />
        
        <GridText value="7000+" label="Innovators" baseSize="8.5vw" />

        <GridItem src={GRID_IMAGES[4]} />
        <GridItem src={GRID_IMAGES[5]} />
        <GridItem src={GRID_IMAGES[6]} />
        <GridItem src={GRID_IMAGES[7]} />
        
        <GridText value="60+" label="Speakers" highlight baseSize="10vw" />

        <GridItem src={GRID_IMAGES[8]} />
        <GridItem src={GRID_IMAGES[9]} />
        <GridItem src={GRID_IMAGES[10]} />
        <GridItem src={GRID_IMAGES[11]} />

        <GridText value="100+" label="Booths" baseSize="11vw" />

        <GridItem src={GRID_IMAGES[12]} />
        <GridItem src={GRID_IMAGES[15]} />
        <GridItem src={GRID_IMAGES[2]} />
        <GridItem src={GRID_IMAGES[3]} />

        {/* <GridText value="10+" label="Tracks" highlight baseSize="11vw" />

        <GridItem src={GRID_IMAGES[4]} />
        <GridItem src={GRID_IMAGES[5]} /> */}
      </div>
    </section>
  )
}
