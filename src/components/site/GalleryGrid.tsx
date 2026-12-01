'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'

export type GalleryPhoto = { id: number; thumb: string; full: string; width?: number | null; height?: number | null; alt: string; caption?: string | null; credit?: string | null }

/** Album photos in a masonry grid; clicking one opens it full size with previous/next, arrow keys and swipe. */
export function GalleryGrid({ photos, title }: { photos: GalleryPhoto[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const touchX = useRef<number | null>(null)

  const show = useCallback((i: number) => setIndex(((i % photos.length) + photos.length) % photos.length), [photos.length])
  const close = useCallback(() => setIndex(null), [])

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (index !== null && !d.open) d.showModal()
    if (index === null && d.open) d.close()
  }, [index])

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') show(index + 1)
      if (e.key === 'ArrowLeft') show(index - 1)
    }
    window.addEventListener('keydown', onKey)
    // Load the neighbours so next/previous feel instant.
    for (const n of [index + 1, index - 1]) {
      const p = photos[((n % photos.length) + photos.length) % photos.length]
      if (p) new Image().src = p.full
    }
    return () => window.removeEventListener('keydown', onKey)
  }, [index, photos, show])

  const current = index === null ? null : photos[index]

  return (
    <>
      <ul className="gallery-grid">
        {photos.map((p, i) => (
          <li key={p.id}>
            <button type="button" className="gallery-grid__item" onClick={() => show(i)} aria-label={`Open photo ${i + 1} of ${photos.length}${p.caption ? `: ${p.caption}` : ''}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.thumb} alt={p.alt} loading={i < 6 ? 'eager' : 'lazy'} width={p.width ?? undefined} height={p.height ?? undefined} />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={title}
        onClose={close}
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
        onTouchEnd={(e) => {
          if (touchX.current === null || index === null) return
          const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current
          if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1))
          touchX.current = null
        }}
      >
        {current && index !== null && (
          <div className="lightbox__inner">
            <div className="lightbox__bar">
              <span>
                {index + 1} / {photos.length}
              </span>
              <span className="lightbox__actions">
                <a href={current.full} target="_blank" rel="noreferrer" className="lightbox__btn">
                  Open full size
                </a>
                <button type="button" className="lightbox__btn" onClick={close} aria-label="Close">
                  ✕
                </button>
              </span>
            </div>
            <figure className="lightbox__figure">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={current.id} src={current.full} alt={current.alt} />
              {(current.caption || current.credit) && (
                <figcaption>
                  {current.caption}
                  {current.credit && <span className="lightbox__credit"> Photo: {current.credit}</span>}
                </figcaption>
              )}
            </figure>
            {photos.length > 1 && (
              <>
                <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => show(index - 1)} aria-label="Previous photo">
                  ‹
                </button>
                <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => show(index + 1)} aria-label="Next photo">
                  ›
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  )
}
