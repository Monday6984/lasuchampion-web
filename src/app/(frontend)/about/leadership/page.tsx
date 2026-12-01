import type { Metadata } from 'next'
import Link from 'next/link'

import { AboutTabs } from '@/components/site/AboutTabs'
import { getExcos, getSettings, mediaUrl } from '@/lib/data'
import { founder } from '@/lib/our-story'

export const revalidate = 300
export const metadata: Metadata = {
  title: 'Leadership · LASU Champion Press Club',
  description: 'The founder and the executives who lead LASU Champion Press Club, session by session.',
}

export default async function LeadershipPage() {
  const [settings, excos] = await Promise.all([getSettings(), getExcos()])
  const current = settings.currentExcoSession ?? ''
  const byOrder = (a: { order?: number | null }, b: { order?: number | null }) => (a.order ?? 10) - (b.order ?? 10)
  const now = excos.filter((e) => e.session === current).sort(byOrder)
  const past = new Map<string, typeof excos>()
  for (const e of excos.filter((x) => x.session !== current)) past.set(e.session, [...(past.get(e.session) ?? []), e])
  const pastSessions = [...past.keys()].sort().reverse()

  return (
    <>
      <AboutTabs current="/about/leadership" />
      <section className="wrap page-head">
        <span className="kick">LASU Champion Press Club</span>
        <h1 className="hd hd-xxl">Leadership</h1>
        <p className="standfirst">The founder and the executives who run the club and its editorial board, one academic session at a time.</p>
      </section>

      <section className="wrap leadership-founder" aria-label="Founder">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={founder.photo} alt={founder.name} width={640} height={800} />
        <div>
          <span className="kick kick--sm">Founder</span>
          <strong className="hd hd-m">{founder.name}</strong>
          <p className="meta">
            Conceived the vision in 1987 and revived the club in 2025. <Link href="/about">Read his story</Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="exco-h" className="wrap section">
        <div className="band-head">
          <h2 id="exco-h">{current ? `Executives · ${current} session` : 'Executives'}</h2>
        </div>
        {now.length > 0 ? (
          <div className="people-grid">
            {now.map((e) => {
              const photo = mediaUrl(e.photo, 'cover')
              return (
                <div key={e.id} className="person">
                  <div className="ph ph--portrait">{photo && <img src={photo} alt={e.name} loading="lazy" />}</div>
                  <span className="kick kick--sm">{e.office}</span>
                  <strong className="person__name">{e.name}</strong>
                  {e.faculty && <span className="meta">{e.faculty}</span>}
                </div>
              )
            })}
          </div>
        ) : (
          <p className="empty">The current executives will be listed here soon.</p>
        )}
      </section>

      {pastSessions.length > 0 && (
        <section aria-labelledby="past-h" className="wrap section past-execs">
          <div className="band-head">
            <h2 id="past-h">Past executives</h2>
          </div>
          {pastSessions.map((s) => (
            <details key={s} className="session">
              <summary>{s} session</summary>
              <ul>
                {(past.get(s) ?? []).sort(byOrder).map((e) => (
                  <li key={e.id}>
                    <strong>{e.office}:</strong> {e.name}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </section>
      )}
    </>
  )
}
