import { NextResponse, type NextRequest } from 'next/server'
import sharp from 'sharp'

import { payload } from '@/lib/data'

/**
 * The picture link previews use (WhatsApp, Facebook, X, LinkedIn, Telegram): any uploaded image,
 * cropped to 1200×630 and saved as a JPEG, served from the site's own address. Works for every
 * existing image, whatever its original size or format (WebP and PNG included). Browsers and the
 * apps' preview robots keep a copy for a long time, so each picture is only made now and then.
 */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id.replace(/\.jpe?g$/i, ''))
  const fallback = () => NextResponse.redirect(new URL('/brand/og-default.jpg', process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'), 302)
  if (!Number.isInteger(id) || id <= 0) return fallback()

  try {
    const p = await payload()
    const media = await p.findByID({ collection: 'media', id, depth: 0, disableErrors: true })
    if (!media || !media.mimeType?.startsWith('image/')) return fallback()
    const source = media.sizes?.hero?.url || media.url
    if (!source) return fallback()

    const res = await fetch(source, { signal: AbortSignal.timeout(15_000) })
    if (!res.ok) return fallback()
    const input = Buffer.from(await res.arrayBuffer())
    const focus =
      typeof media.focalX === 'number' && typeof media.focalY === 'number' ? { x: media.focalX, y: media.focalY } : null
    let img = sharp(input, { failOn: 'none' }).rotate()
    if (focus && media.width && media.height) {
      // Keep the chosen focal point in frame: crop to 1.91:1 around it, then resize.
      const ratio = 1200 / 630
      const w = Math.min(media.width, Math.round(media.height * ratio))
      const h = Math.min(media.height, Math.round(w / ratio))
      const meta = await sharp(input).metadata()
      const scale = (meta.width ?? media.width) / media.width
      const left = Math.max(0, Math.min(media.width - w, Math.round((focus.x / 100) * media.width - w / 2)))
      const top = Math.max(0, Math.min(media.height - h, Math.round((focus.y / 100) * media.height - h / 2)))
      img = img.extract({ left: Math.round(left * scale), top: Math.round(top * scale), width: Math.round(w * scale), height: Math.round(h * scale) })
    }
    const out = await img
      .resize(1200, 630, { fit: 'cover', position: 'attention', withoutEnlargement: false })
      .flatten({ background: '#ffffff' })
      .jpeg({ quality: 78, mozjpeg: true })
      .toBuffer()

    return new NextResponse(new Uint8Array(out), {
      headers: {
        'Content-Type': 'image/jpeg',
        'Content-Length': String(out.length),
        'Cache-Control': 'public, max-age=604800, s-maxage=2592000, stale-while-revalidate=86400',
      },
    })
  } catch {
    return fallback()
  }
}
