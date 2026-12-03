import type { Metadata } from 'next'
import Link from 'next/link'

import { AboutTabs } from '@/components/site/AboutTabs'
import { getExcos, getSettings, mediaUrl } from '@/lib/data'
import { LEADERSHIP_GROUPS } from '@/lib/leadership'
import { founder } from '@/lib/our-story'
import type { Exco } from '@/payload-types'

export const revalidate = 300
export const metadata: Metadata = {
  title: 'Leadership',
  description: 'The founder, editorial board, staff advisers and Student Affairs leadership of LASU Champion Press Club.',
}

const byOrder = (a: Exco, b: Exco) => (a.order ?? 10) - (b.order ?? 10) || a.name.localeCompare(b.name)
const initials = (name: string) =>
  name
    .replace(/^(prof(essor)?|dr|mr|mrs|ms|miss)\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('')

function Person({ person }: { person: Exco }) {
  const photo = mediaUrl(person.photo, 'cover')
  return (
    <div className="person">
      <div className="ph ph--portrait">
        {photo ? (
          <img src={photo} alt={person.name} loading="lazy" />
        ) : (
          <span className="person__initials" aria-hidden="true">
            {initials(person.name)}
          </span>
        )}
      </div>
      <span className="kick kick--sm">{person.office}</span>
      <strong className="person__name">{person.name}</strong>
      {person.faculty && <span className="meta">{person.faculty}</span>}
    </div>
  )
}

export default async function LeadershipPage() {
  const [settings, everyone] = await Promise.all([getSettings(), getExcos()])
  const current = settings.currentExcoSession ?? ''
  const groupOf = (e: Exco) => e.group ?? 'editorial'

  const groups = LEADERSHIP_GROUPS.map((g) => ({
    ...g,
    people: everyone.filter((e) => groupOf(e) === g.value && (!g.bySession || e.session === current)).sort(byOrder),
  })).filter((g) => g.people.length > 0)

  // Earlier Editorial Boards and Executives, newest session first.
  const past = new Map<string, Exco[]>()
  for (const e of everyone) {
    const g = LEADERSHIP_GROUPS.find((x) => x.value === groupOf(e))
    if (g?.bySession && e.session && e.session !== current) past.set(e.session, [...(past.get(e.session) ?? []), e])
  }
  const pastSessions = [...past.keys()].sort().reverse()

  return (
    <>
      <AboutTabs current="/about/leadership" />
      <section className="wrap page-head">
        <span className="kick">LASU Champion Press Club</span>
        <h1 className="hd hd-xxl">Leadership</h1>
        <p className="standfirst">The people who guide the club, edit the magazine and support its work at Lagos State University.</p>
      </section>

      {groups.length === 0 && (
        <section className="wrap section">
          <p className="empty">The club&apos;s leadership will be listed here soon.</p>
        </section>
      )}

      {groups.map((g) => (
        <section key={g.value} aria-labelledby={`g-${g.value}`} className="wrap section leadership-group">
          <div className="band-head">
            <h2 id={`g-${g.value}`}>{g.bySession && current ? `${g.label} · ${current}` : g.label}</h2>
          </div>
          <div className={`people-grid ${g.value === 'editorial' || g.value === 'executives' ? 'people-grid--4' : 'people-grid--3'}`}>
            {g.people.map((p) => (
              <Person key={p.id} person={p} />
            ))}
          </div>
        </section>
      ))}

      {pastSessions.length > 0 && (
        <section aria-labelledby="past-h" className="wrap section past-execs">
          <div className="band-head">
            <h2 id="past-h">Past sessions</h2>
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
    </>
  )
}
