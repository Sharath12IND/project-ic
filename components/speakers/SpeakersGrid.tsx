'use client'

import React, { useRef, useEffect } from 'react'
import { speakersList } from '@/data/speakers'
import gsap from 'gsap'
import Flip from 'gsap/Flip'
import ScrollTrigger from 'gsap/ScrollTrigger'
import SplitType from 'split-type'

gsap.registerPlugin(Flip, ScrollTrigger)

// ──────────────────────────────────────────────────────────
// GSAP Flip Gallery — Pinned ScrollTrigger rows
// 3 rows, alternating directions, sequential pinning
// ──────────────────────────────────────────────────────────

export function SpeakersGrid() {
  const containerRef = useRef<HTMLDivElement>(null)

  const gridSpeakers = speakersList.filter(s => !s.featured)
  const row1 = gridSpeakers.slice(0, 7)
  const row2 = gridSpeakers.slice(7, 13)
  const row3 = gridSpeakers.slice(13)

  useEffect(() => {
    if (!containerRef.current) return

    // ── ScrollTrigger: Pin each row and scrub horizontal scroll ──
    const scrollWrappers = containerRef.current.querySelectorAll<HTMLElement>('[data-scroll="wrapper"]')

    scrollWrappers.forEach((wrapper, rowIndex) => {
      const scrollContent = wrapper.querySelector<HTMLElement>('[data-scroll="content"]')
      if (!scrollContent) return

      const isReversed = rowIndex === 1 // Row 2 goes right-to-left

      if (isReversed) {
        // Start row 2 scrolled to the end, animate back to start
        gsap.set(scrollContent, { x: () => -(scrollContent.scrollWidth - window.innerWidth) })
        gsap.to(scrollContent, {
          x: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${scrollContent.scrollWidth}`,
            invalidateOnRefresh: true,
          },
        })
      } else {
        // Normal: start at 0, scroll left
        gsap.to(scrollContent, {
          x: () => -(scrollContent.scrollWidth - window.innerWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${scrollContent.scrollWidth}`,
            invalidateOnRefresh: true,
          },
        })
      }
    })

    // ── Cache DOM for Flip ──
    const galleryImagesWrapper = containerRef.current.querySelectorAll<HTMLElement>('[data-gallery="image-wrapper"]')
    const galleryImages = containerRef.current.querySelectorAll<HTMLElement>('[data-gallery="image"]')

    const sectionContent = containerRef.current.querySelector<HTMLElement>('[data-content="section"]')
    if (!sectionContent || galleryImagesWrapper.length === 0) return

    const contents = containerRef.current.querySelectorAll<HTMLElement>('[data-content="details"]')
    const contentWrappers = containerRef.current.querySelectorAll<HTMLElement>('[data-content="details-wrapper"]')

    // Remove placeholder images from content wrappers
    const contentWrapperImages = containerRef.current.querySelectorAll('[data-content="details-wrapper"] .image_container')
    contentWrapperImages.forEach(image => image.remove())

    // ── State ──
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const listOfSplits: any[] = []
    let currentOpenIndex: number | null = null
    let isAnimating = false
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let currentAnimation: any = null

    // ── Initialize content ──
    contents.forEach((content, index) => {
      content.classList.add('is-hidden')
      listOfSplits[index] = initializeSplitText(content)
    })

    function initializeSplitText(content: HTMLElement) {
      if (!content) return null

      const contentTitleTop = content.querySelectorAll('[data-content="text-top"] div')
      const contentTitleBottom = content.querySelectorAll('[data-content="text-bottom"] div')
      const contentTextLeft = content.querySelectorAll('[data-content="text-left"] div')
      const contentTextRight = content.querySelectorAll('[data-content="text-right"] div')

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const titleTopSplits: any[] = Array.from(
        contentTitleTop,
        n => new SplitType(n as HTMLElement, { types: 'chars' })
      )
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const titleBottomSplits: any[] = Array.from(
        contentTitleBottom,
        n => new SplitType(n as HTMLElement, { types: 'chars' })
      )

      titleTopSplits[0]?.chars?.forEach((char: HTMLElement) => {
        const wrapper = document.createElement('div')
        wrapper.classList.add('char-wrap')
        char.parentNode?.insertBefore(wrapper, char)
        wrapper.appendChild(char)
      })

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const textLeftSplits: any[] = Array.from(
        contentTextLeft,
        n => new SplitType(n as HTMLElement, { types: 'lines' })
      )
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const textRightSplits: any[] = Array.from(
        contentTextRight,
        n => new SplitType(n as HTMLElement, { types: 'lines' })
      )

      ;[textLeftSplits, textRightSplits].forEach(splits => {
        splits.forEach(split => {
          split.lines?.forEach((line: HTMLElement) => {
            const wrapper = document.createElement('div')
            wrapper.classList.add('line-wrap')
            line.parentNode?.insertBefore(wrapper, line)
            wrapper.appendChild(line)
          })
        })
      })

      return { titleTopSplits, titleBottomSplits, textLeftSplits, textRightSplits }
    }

    // ── Open Animation ──
    const openContent = (index: number) => {
      if (isAnimating) return
      isAnimating = true

      // Disable body scroll
      document.body.style.overflow = 'hidden'

      contents[index].classList.remove('is-hidden')
      const currentWrapper = contentWrappers[index]
      const splits = listOfSplits[index]
      if (!splits) return

      splits.titleTopSplits[0]?.chars?.forEach((char: HTMLElement) => {
        char.style.willChange = 'transform, clip-path'
      })

      currentAnimation = gsap.timeline({
        defaults: { duration: 1.25, ease: 'power4.inOut' },
        onStart: () => {
          sectionContent.classList.remove('is-hidden')
        },
        onComplete: () => {
          isAnimating = false
          currentOpenIndex = index
          currentAnimation = null
          splits.titleTopSplits[0]?.chars?.forEach((char: HTMLElement) => {
            char.style.willChange = 'auto'
          })
        },
      })

      currentAnimation
        .addLabel('start', 0)
        .addLabel('texts', 0.5)
        // Atomic: capture state, move DOM, create Flip — all in one tick
        .add(() => {
          const flipState = Flip.getState(galleryImages[index])
          currentWrapper.appendChild(galleryImages[index])
          Flip.from(flipState, {
            duration: 1.25,
            ease: 'power4.inOut',
          })
        }, 'start')
        .to(
          gsap.utils.toArray(galleryImagesWrapper).filter((_, i) => i !== index),
          { clipPath: 'inset(100% 0 0 0)', duration: 0.75, ease: 'power3.inOut' },
          0
        )
        .fromTo(
          [splits.titleTopSplits[0]?.elements, splits.titleTopSplits[0]?.elements],
          { xPercent: 15 },
          { xPercent: 0, duration: 1, ease: 'power3.out' },
          'start+=1.25'
        )
        .fromTo(
          [splits.titleTopSplits[0]?.chars, splits.titleBottomSplits[0]?.chars],
          { clipPath: 'inset(0 100% 0 0)', xPercent: 10 },
          { clipPath: 'inset(0 0% 0 0)', xPercent: 0, duration: 0.75, ease: 'power3.out' },
          'start+=1.25'
        )
        .fromTo(
          [
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ...(splits.textLeftSplits?.flatMap((split: any) => split.lines) || []),
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ...(splits.textRightSplits?.flatMap((split: any) => split.lines) || []),
          ],
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, stagger: 0.025 },
          'start+=1.2'
        )
    }

    // ── Hide Animation ──
    const hideContent = (index: number) => {
      if (isAnimating || currentOpenIndex === null) return
      isAnimating = true

      const currentWrapper = contentWrappers[index]
      const splits = listOfSplits[index]
      if (!splits) return

      currentAnimation = gsap.timeline({
        defaults: { duration: 1.25, ease: 'power4.inOut' },
        onComplete: () => {
          isAnimating = false
          currentOpenIndex = null
          currentAnimation = null
          sectionContent.classList.add('is-hidden')
          contents[index].classList.add('is-hidden')
          // Re-enable body scroll
          document.body.style.overflow = ''
        },
      })

      currentAnimation
        .addLabel('start', 0)
        .fromTo(
          [splits.titleTopSplits[0]?.elements, splits.titleBottomSplits[0]?.elements],
          { xPercent: 0 },
          { xPercent: 10, ease: 'power3.out', duration: 1 },
          'start'
        )
        .fromTo(
          [splits.titleTopSplits[0]?.chars, splits.titleBottomSplits[0]?.chars],
          { clipPath: 'inset(0 0% 0 0)', xPercent: 0 },
          { clipPath: 'inset(0 100% 0 0)', xPercent: 10, ease: 'power3.out', duration: 0.75 },
          'start'
        )
        .to(
          [
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ...(splits.textLeftSplits?.flatMap((split: any) => split.lines) || []),
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ...(splits.textRightSplits?.flatMap((split: any) => split.lines) || []),
          ],
          { yPercent: 100, stagger: 0.025, duration: 0.75 },
          'start'
        )
        // Atomic: capture state, move DOM, create Flip — all in one tick
        .add(() => {
          const contentWrapperImage = currentWrapper.querySelector('.image_container')
          if (!contentWrapperImage) return
          const flipState = Flip.getState(contentWrapperImage)
          galleryImagesWrapper[index].appendChild(contentWrapperImage)
          Flip.from(flipState, {
            duration: 1.25,
            ease: 'power3.inOut',
          })
        }, 'start+=0.25')
        // Padding: ensure timeline extends past the Flip's end (0.25 + 1.25 = 1.5s)
        // so onComplete doesn't fire until the Flip finishes
        .to(
          gsap.utils.toArray(galleryImagesWrapper).filter((_, i) => i !== index),
          { clipPath: 'inset(0% 0 0 0)', duration: 0.5 },
          'start+=1'
        )
        .set(galleryImagesWrapper, { clipPath: 'none' }, 'start+=1.55')
    }

    // ── Event Listeners ──
    galleryImagesWrapper.forEach((wrapper, index) => {
      wrapper.addEventListener('click', () => {
        if (currentOpenIndex === null) openContent(index)
      })
    })

    contentWrappers.forEach((wrapper, index) => {
      wrapper.addEventListener('click', () => {
        if (currentOpenIndex === index) hideContent(index)
      })
    })

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  // Helper: render gallery row cards
  const renderRow = (speakers: typeof gridSpeakers) => (
    speakers.map((speaker) => (
      <div key={speaker.id} className="gallery_image" data-gallery="image-wrapper">
        <div className="image_container" data-gallery="image">
          {speaker.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={speaker.image}
              alt={speaker.name}
              loading="eager"
            />
          )}
        </div>
        {/* Hover overlay */}
        <div className="card-hover-overlay">
          <span className="card-hover-label">Click to Explore</span>
          <span className="card-hover-name">{speaker.name}</span>
        </div>
      </div>
    ))
  )

  // Helper: render expanded detail content for a speaker
  const renderContent = (speaker: typeof gridSpeakers[0]) => (
    <div key={`detail-${speaker.id}`} className="content is-hidden" data-content="details">
      <div className="content_wrapper" data-content="details-wrapper">
        <div className="content_title-top" data-content="text-top">
          <div className="title-big">{speaker.name.split(' ')[0]}</div>
        </div>
        <div className="content_title-bottom" data-content="text-bottom">
          <div className="title-big">{speaker.name.split(' ').slice(1).join(' ')}</div>
        </div>
        <div className="content_text-left" data-content="text-left">
          <div className="title-small">{speaker.role.split(',')[0]}</div>
          <div className="paragraph">
            {(speaker as unknown as Record<string, string>).bio || `${speaker.role}. A visionary leader driving profound impact in the global innovation ecosystem.`}
          </div>
        </div>
        <div className="content_text-right" data-content="text-right">
          <div className="title-small">Profile</div>
          <div className="paragraph">
            Distinguished expert with deep domain knowledge and transformative vision. A cornerstone speaker at Innovators Conclave 2026.
          </div>
        </div>
        <div className="image_container" data-content="image">
          {speaker.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={speaker.image}
              alt={speaker.name}
              loading="eager"
            />
          )}
        </div>
      </div>
      {/* Exit hint */}
      <div className="exit-hint">Click on image to close</div>
    </div>
  )

  return (
    <>
      <style jsx global>{`
        /* ── Reference CSS Port ── */
        .speakers-grid-root {
          background-color: #fff;
          color: #333;
          font-family: 'Satoshi', sans-serif;
          font-size: 0.9rem;
          line-height: 1em;
        }
        .speakers-grid-root img {
          object-fit: cover;
          width: 100%;
          max-width: 100%;
          height: 100%;
          display: inline-block;
          vertical-align: middle;
        }
        .speakers-grid-root .gallery_image:nth-child(odd) {
          transform: translateY(30%);
        }
        .speakers-grid-root .gallery_image:nth-child(even) {
          transform: translateY(-30%);
        }
        .speakers-grid-root .row-reverse .gallery_image:nth-child(odd) {
          transform: translateY(-30%);
        }
        .speakers-grid-root .row-reverse .gallery_image:nth-child(even) {
          transform: translateY(30%);
        }
        .speakers-grid-root .paragraph {
          width: 100%;
          display: block;
          white-space: normal;
        }
        .speakers-grid-root .line,
        .speakers-grid-root .word,
        .speakers-grid-root .line-wrap,
        .speakers-grid-root .char-wrap {
          overflow: hidden;
        }
        .speakers-grid-root .line-wrap,
        .speakers-grid-root .char-wrap {
          display: inline-block;
        }
        .speakers-grid-root .is-hidden {
          visibility: hidden;
        }

        /* ── Section heading (matches IC2026 theme) ── */
        .speakers-grid-root .section-heading {
          text-align: center;
          padding: 4rem 2rem 3rem;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .speakers-grid-root .section-heading .heading-badge {
          display: inline-block;
          padding: 0.375rem 1rem;
          border: 1px solid rgba(99,102,241,0.2);
          background: rgba(99,102,241,0.05);
          color: #6366f1;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          font-size: 0.7rem;
          border-radius: 9999px;
          margin-bottom: 1.25rem;
        }
        .speakers-grid-root .section-heading h2 {
          font-size: clamp(2rem, 4vw, 3.25rem);
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: -0.04em;
          color: #000;
          line-height: 1;
        }
        .speakers-grid-root .section-heading h2 .brand {
          color: #6366f1;
        }
        .speakers-grid-root .section-heading .heading-sub {
          margin-top: 1.5rem;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.25em;
          color: #aaa;
          font-weight: 600;
        }

        /* ── Fullscreen detail overlay ── */
        .speakers-grid-root .section_content {
          flex-flow: row;
          justify-content: center;
          align-items: center;
          width: 100vw;
          overflow: hidden;
          position: fixed;
          inset: 0;
          z-index: 100;
          display: flex;
          background-color: #fff;
        }
        .speakers-grid-root .section_content.is-hidden {
          z-index: 0;
          visibility: hidden;
        }
        .speakers-grid-root .content {
          position: absolute;
          top: 0;
          justify-content: center;
          align-items: center;
          width: 100%;
          height: 100vh;
          display: flex;
        }
        .speakers-grid-root .content_wrapper {
          aspect-ratio: 16 / 9;
          cursor: pointer;
          width: 50vw;
          position: relative;
        }
        .speakers-grid-root .content_title-top {
          mix-blend-mode: difference;
          filter: invert();
          justify-content: flex-start;
          align-items: center;
          width: 105%;
          margin-left: 2em;
          display: flex;
          position: absolute;
          bottom: calc(100% - 1.5vw);
        }
        .speakers-grid-root .content_title-bottom {
          color: #000;
          mix-blend-mode: difference;
          filter: invert();
          justify-content: flex-end;
          align-items: center;
          width: 105%;
          margin-left: 2em;
          display: flex;
          position: absolute;
          top: calc(100% - 1.75vw);
          left: 0%;
        }
        .speakers-grid-root .title-big {
          color: #000;
          font-family: 'Generalsans', Tahoma, sans-serif;
          font-size: 6vw;
          line-height: 0.8em;
          font-weight: 600;
          text-transform: uppercase;
        }
        .speakers-grid-root .title-small {
          text-transform: uppercase;
          font-family: 'Generalsans', Tahoma, sans-serif;
          font-size: clamp(0.9rem, 0.9vw, 2.5rem);
          font-weight: 600;
          line-height: 1.1;
          overflow: hidden;
        }
        .speakers-grid-root .content_text-left {
          gap: 0.25rem;
          text-align: right;
          flex-flow: column;
          justify-content: flex-end;
          align-items: flex-end;
          width: 17vw;
          height: 100%;
          padding: 2.5em 1em 2.5em 0;
          display: flex;
          position: absolute;
          right: 100%;
        }
        .speakers-grid-root .content_text-right {
          gap: 0.5rem;
          flex-flow: column;
          width: 17vw;
          height: 100%;
          padding: 2.5em 0 2.5em 1em;
          display: flex;
          position: absolute;
          left: 100%;
        }
        .speakers-grid-root .content:nth-child(even) .content_title-top {
          justify-content: flex-end;
        }
        .speakers-grid-root .content:nth-child(even) .content_title-bottom {
          justify-content: flex-start;
        }
        .speakers-grid-root .content:nth-child(even) .content_text-left {
          justify-content: flex-start;
        }
        .speakers-grid-root .content:nth-child(even) .content_text-right {
          justify-content: flex-end;
        }
        .speakers-grid-root .paragraph {
          font-size: clamp(0.9rem, 0.9vw, 2.5rem);
          line-height: 1.1;
          overflow: hidden;
        }

        /* ── Gallery layout ── */
        .speakers-grid-root .gallery {
          gap: 7.5vw;
          flex-flow: row;
          justify-content: center;
          align-items: center;
          height: 100%;
          display: flex;
        }
        .speakers-grid-root .gallery_image {
          aspect-ratio: 1;
          cursor: pointer;
          height: 45vh;
          position: relative;
        }
        .speakers-grid-root .scroll-wrapper {
          width: 100vw;
          height: 100vh;
          position: relative;
          overflow: hidden;
        }
        .speakers-grid-root .scroll-content {
          flex-flow: row;
          justify-content: flex-start;
          align-items: center;
          width: fit-content;
          height: 100%;
          padding-left: 35vw;
          padding-right: 35vw;
          display: flex;
        }
        .speakers-grid-root .image_container {
          width: 100%;
          height: 100%;
        }

        /* ── Card hover overlay ── */
        .speakers-grid-root .card-hover-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          background: rgba(0,0,0,0);
          opacity: 0;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          pointer-events: none;
          z-index: 10;
        }
        .speakers-grid-root .gallery_image:hover .card-hover-overlay {
          opacity: 1;
          background: rgba(0,0,0,0.35);
        }
        .speakers-grid-root .card-hover-label {
          font-family: 'Generalsans', Tahoma, sans-serif;
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.25em;
          color: #fff;
          background: rgba(0,0,0,0.6);
          padding: 0.5em 1.2em;
          border-radius: 100px;
          backdrop-filter: blur(4px);
        }
        .speakers-grid-root .card-hover-name {
          font-family: 'Generalsans', Tahoma, sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: rgba(255,255,255,0.7);
        }

        /* ── Exit hint in detail view ── */
        .speakers-grid-root .exit-hint {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'Generalsans', Tahoma, sans-serif;
          font-size: 0.7rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.3em;
          color: #999;
          pointer-events: none;
          animation: exitHintPulse 2.5s ease-in-out infinite;
        }
        @keyframes exitHintPulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }

        /* ── Row divider ── */
        .speakers-grid-root .row-divider {
          width: 100%;
          height: 1px;
          background: #e5e5e5;
        }

        /* ── Responsive ── */
        @media screen and (max-width: 991px) {
          .speakers-grid-root .content_text-right,
          .speakers-grid-root .content_text-left {
            width: 20vw;
          }
        }
        @media screen and (max-width: 767px) {
          .speakers-grid-root .content_wrapper {
            width: 75vw;
          }
          .speakers-grid-root .gallery_image {
            width: 50vw;
            height: auto;
          }
          .speakers-grid-root .content_text-right,
          .speakers-grid-root .content_text-left {
            display: none;
          }
          .speakers-grid-root .content_title-top,
          .speakers-grid-root .content_title-bottom {
            width: 100%;
            margin-left: 0;
          }
        }
      `}</style>

      <section ref={containerRef} className="speakers-grid-root relative">

        {/* ── Section Heading ── */}
        <div className="section-heading">
          <div className="heading-badge">The Lineup</div>
          <h2>Speaker <span className="brand">Showcase</span></h2>
          <p className="heading-sub">Scroll to explore · Click to expand</p>
        </div>

        {/* ── Row 1: scrolls left (default) ── */}
        <div className="scroll-wrapper" data-scroll="wrapper">
          <section className="scroll-content" data-scroll="content">
            <div className="gallery">
              {renderRow(row1)}
            </div>
          </section>
        </div>

        <div className="row-divider" />

        {/* ── Row 2: scrolls right (reversed stagger + direction) ── */}
        <div className="scroll-wrapper" data-scroll="wrapper">
          <section className="scroll-content" data-scroll="content">
            <div className="gallery row-reverse">
              {renderRow(row2)}
            </div>
          </section>
        </div>

        <div className="row-divider" />

        {/* ── Row 3: scrolls left again ── */}
        <div className="scroll-wrapper" data-scroll="wrapper">
          <section className="scroll-content" data-scroll="content">
            <div className="gallery">
              {renderRow(row3)}
            </div>
          </section>
        </div>

        {/* ── Fullscreen Details Portal ── */}
        <section className="section_content is-hidden" data-content="section">
          {gridSpeakers.map((speaker) => renderContent(speaker))}
        </section>

      </section>
    </>
  )
}
