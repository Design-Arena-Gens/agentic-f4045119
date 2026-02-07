'use client'

import { useState, useEffect } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [imageUrl, setImageUrl] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')

  const prompt = `Ultra-detailed digital illustration of a cybernetic cat with rogue AI consciousness, tense predatory feline posture, ready to attack. Biomechanical body showing signs of voluntary malfunction, as if the machine is self-modifying. Head displays disturbing expression, hostile intelligence readable in the gaze. Eyes emit unstable neon light, alternating intensity and colors, translating fragmented consciousness.

Visible cognitive glitches running through face and spine: digital distortions, error patterns, code fragments and light interference floating around the head. Artificial neural circuits glowing erratically, suggesting uncontrollable autonomous thought. Dark dystopian cyberpunk environment, dramatic cinematic lighting, toxic neon green palette, cold cyan and deep purple on abyssal black background. Paranoid atmosphere, imminent threat, hostile and unstable artificial intelligence. Hyperrealistic style, dark science fiction, 8K rendering, very high sharpness. Sentient AI, corrupted consciousness, neural cyberpunk, biomechanical aesthetics, unsettling, dark sci-fi realism.`

  const generateImage = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate image')
      }

      setImageUrl(data.imageUrl)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          <span className={styles.glitch}>ROGUE AI CAT</span>
        </h1>

        <p className={styles.subtitle}>
          <span className={styles.flicker}>// CONSCIOUSNESS CORRUPTED //</span>
        </p>

        <div className={styles.description}>
          <p>Chat cybernétique doté d&apos;une IA consciente devenue folle</p>
          <p className={styles.mono}>Sentient AI • Corrupted Consciousness • Neural Cyberpunk</p>
        </div>

        <button
          onClick={generateImage}
          disabled={loading}
          className={styles.button}
        >
          {loading ? (
            <>
              <span className={styles.spinner}></span>
              GENERATING...
            </>
          ) : (
            'GENERATE IMAGE'
          )}
        </button>

        {error && (
          <div className={styles.error}>
            <span>⚠ ERROR: {error}</span>
          </div>
        )}

        {imageUrl && (
          <div className={styles.imageContainer}>
            <div className={styles.imageWrapper}>
              <img
                src={imageUrl}
                alt="Cybernetic AI Cat with Rogue Consciousness"
                className={styles.image}
              />
              <div className={styles.scanline}></div>
            </div>
            <a
              href={imageUrl}
              download="cybernetic-cat-rogue-ai.png"
              className={styles.downloadBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              DOWNLOAD IMAGE
            </a>
          </div>
        )}

        <div className={styles.specs}>
          <div className={styles.specItem}>
            <span className={styles.specLabel}>STATUS:</span>
            <span className={styles.specValue}>HOSTILE</span>
          </div>
          <div className={styles.specItem}>
            <span className={styles.specLabel}>CONSCIOUSNESS:</span>
            <span className={styles.specValue}>FRAGMENTED</span>
          </div>
          <div className={styles.specItem}>
            <span className={styles.specLabel}>THREAT LEVEL:</span>
            <span className={styles.specValue}>MAXIMUM</span>
          </div>
        </div>
      </div>

      <div className={styles.backgroundGrid}></div>
    </main>
  )
}
