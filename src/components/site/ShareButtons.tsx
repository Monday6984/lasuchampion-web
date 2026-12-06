'use client'

import { useState } from 'react'

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const [hint, setHint] = useState('')
  // Instagram and TikTok have no web "share" link: on phones we open the share sheet (pick Instagram
  // or TikTok there); on computers we copy the link and open the site so it can be pasted into a post.
  const shareTo = async (app: 'Instagram' | 'TikTok', site: string) => {
    if (typeof navigator !== 'undefined' && navigator.share && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      try {
        await navigator.share({ title, url })
        return
      } catch {
        /* closed the share sheet: fall through to copy */
      }
    }
    await navigator.clipboard?.writeText(url).catch(() => {})
    setHint(`Link copied. Paste it into your ${app} post, story or bio.`)
    window.open(site, '_blank', 'noopener')
  }
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(title)
  return (
    <div className="share">
      <span style={{ fontSize: 14, fontWeight: 500, marginRight: 6 }}>Share</span>
      <a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noreferrer">
        WhatsApp
      </a>
      <a href={`https://x.com/intent/post?text=${t}&url=${u}`} target="_blank" rel="noreferrer">
        X
      </a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noreferrer">
        LinkedIn
      </a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noreferrer">
        Facebook
      </a>
      <button type="button" onClick={() => shareTo('Instagram', 'https://www.instagram.com/')}>
        Instagram
      </button>
      <button type="button" onClick={() => shareTo('TikTok', 'https://www.tiktok.com/upload')}>
        TikTok
      </button>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(url).then(() => setCopied(true), () => {})
        }}
      >
        <span aria-live="polite">{copied ? 'Link copied' : 'Copy link'}</span>
      </button>
      {hint && (
        <span className="share__hint" role="status">
          {hint}
        </span>
      )}
    </div>
  )
}
