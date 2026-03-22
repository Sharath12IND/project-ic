'use client'

import React, { useEffect, useState } from 'react'
import styles from './OpeningSequence.module.css'

interface OpeningSequenceProps {
  onComplete: () => void
}

export function OpeningSequence({ onComplete }: OpeningSequenceProps) {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const hasPlayed = sessionStorage.getItem('introPlayed')
    if (hasPlayed) {
      setTimeout(() => {
        setShow(false)
        onComplete()
      }, 0)
      return
    }

    // The sequence takes around 4-5 seconds total.
    // We dismount it after it's done.
    const timer = setTimeout(() => {
      sessionStorage.setItem('introPlayed', 'true')
      setShow(false)
      onComplete() // Trigger Hero animation behind the fade out
    }, 4500)
    
    return () => clearTimeout(timer)
  }, [onComplete])

  if (!show) return null

  // The original jQuery Lettering.js plugin splits words into spans, 
  // and then letters into nested spans.
  // We recreate that exact DOM structure here for CSS perspective to work.
  const renderPhrase = (text: string, delaySeconds: number) => {
    return (
      <h2 className={styles.phrase}>
        {text.split(' ').map((word, wordIdx) => (
          <span key={wordIdx} className={styles.word}>
            {word.split('').map((char, charIdx) => {
              // Ignore spaces in the total count for pure character splitting
              return (
                <span key={charIdx} className={styles.charOuter}>
                  <span 
                    className={styles.charInner}
                    style={{ animationDelay: `${delaySeconds}s` }}
                  >
                    {char}
                  </span>
                </span>
              )
            })}
          </span>
        ))}
      </h2>
    )
  }

  return (
    <div 
      className={styles.container}
      style={{
        opacity: show ? 1 : 0,
        transition: 'opacity 0.5s ease-in-out',
        pointerEvents: show ? 'auto' : 'none'
      }}
    >
      <div className={styles.phrasesContainer}>
        {renderPhrase("INNOVATORS", 0.2)}
        {renderPhrase("CONCLAVE", 1.5)}
        {renderPhrase("2026", 2.8)}
      </div>
    </div>
  )
}
