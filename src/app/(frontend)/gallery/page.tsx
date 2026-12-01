import type { Metadata } from 'next'
import Link from 'next/link'

import { albumCover, formatDate, getAlbums, mediaUrl } from '@/lib/data'

export const revalidate = 300
export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos from LASU Champion Press Club events and campus life at Lagos State University.',
}

export default async function GalleryPage() {
  const albums = await getAlbums()

  return (
    <>
      <section className="wrap page-head">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link href="/">Home</Link> / <span>Gallery</span>
        </nav>
        <h1 className="page-title">Gallery</h1>
        <p className="standfirst">Photos from our events, assignments and campus life.</p>
      </section>

      <section className="wrap section" aria-label="Albums">
        {albums.length === 0 ? (
          <p className="empty">The first albums are on their way.</p>
        ) : (
          <ul className="album-grid">
            {albums.map((a) => {
              const cover = albumCover(a)
              const count = (a.photos ?? []).length
              return (
                <li key={a.id}>
                  <Link href={`/gallery/${a.slug}`} className="album-card">
                    <span className="ph ph--wide">{cover && <img src={mediaUrl(cover, 'card') as string} alt="" loading="lazy" />}</span>
                    <span className="album-card__text">
                      <strong className="hd hd-s">{a.title}</strong>
                      <span className="meta">
                        {formatDate(a.date)} · {count} {count === 1 ? 'photo' : 'photos'}
                      </span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </>
  )
}
