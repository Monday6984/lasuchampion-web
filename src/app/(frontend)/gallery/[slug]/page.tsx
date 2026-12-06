import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { type GalleryPhoto, GalleryGrid } from '@/components/site/GalleryGrid'
import { albumCover, formatDate, getAlbumBySlug, getAlbums, mediaUrl, shareImage } from '@/lib/data'
import type { Media } from '@/payload-types'

export const revalidate = 300

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const albums = await getAlbums().catch(() => [])
  return albums.map((a) => ({ slug: a.slug as string }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const album = await getAlbumBySlug((await params).slug)
  if (!album) return {}
  const cover = albumCover(album)
  return {
    title: `${album.title} · Gallery`,
    description: album.description || `Photos: ${album.title}.`,
    openGraph: { siteName: 'LASU Champion', url: `/gallery/${album.slug}`, title: album.title, images: shareImage(cover, album.title) },
    twitter: { card: 'summary_large_image', title: album.title, images: shareImage(cover, album.title) },
  }
}

export default async function AlbumPage({ params }: Props) {
  const album = await getAlbumBySlug((await params).slug)
  if (!album) notFound()

  const photos: GalleryPhoto[] = (album.photos ?? [])
    .filter((m): m is Media => typeof m === 'object' && Boolean(m?.url))
    .map((m) => ({
      id: m.id,
      thumb: (m.sizes?.gallery?.url || m.sizes?.hero?.url || m.url) as string,
      full: (m.sizes?.hero?.url || m.url) as string,
      width: m.sizes?.gallery?.width || m.width,
      height: m.sizes?.gallery?.height || m.height,
      alt: m.alt || m.caption || album.title,
      caption: m.caption,
      credit: m.credit,
    }))

  return (
    <>
      <section className="wrap page-head">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link href="/">Home</Link> / <Link href="/gallery">Gallery</Link> / <span>{album.title}</span>
        </nav>
        <h1 className="hd hd-xl">{album.title}</h1>
        <p className="meta">
          {formatDate(album.date)} · {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
        </p>
        {album.description && <p className="standfirst">{album.description}</p>}
      </section>
      <section className="wrap section" aria-label="Photos">
        {photos.length > 0 ? <GalleryGrid photos={photos} title={album.title} /> : <p className="empty">No photos in this album yet.</p>}
        <p className="gallery-back">
          <Link href="/gallery" className="pill">
            ← All albums
          </Link>
        </p>
      </section>
    </>
  )
}
