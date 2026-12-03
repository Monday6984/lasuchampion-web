import type { Metadata } from 'next'
import Link from 'next/link'

import { AboutTabs } from '@/components/site/AboutTabs'
import { getSections, getSettings } from '@/lib/data'
import { founder, milestones, patrons, signOff, story, storyIntroCount } from '@/lib/our-story'

export const revalidate = 300
export const metadata: Metadata = {
  title: 'About LASU Champion',
  description: 'LASU Champion Press Club: how it began, the people who launched it, and what we cover.',
}

export default async function AboutPage() {
  const [settings, sections] = await Promise.all([getSettings(), getSections()])
  const history = (settings.history ?? '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)

  return (
    <>
      <AboutTabs current="/about" />
      <section className="wrap about-hero">
        <div className="about-hero__copy">
          <span className="kick">About LASU Champion</span>
          <h1 className="hd hd-xxl">{settings.tagline || 'The Foremost Inter-Campus News Magazine'}</h1>
          {settings.mission && <p className="standfirst">{settings.mission}</p>}
          {history.map((p, i) => (
            <p key={i} className="body-text">
              {p}
            </p>
          ))}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="about-hero__logo" src="/brand/lasu-champion-logo.png" alt="LASU Champion logo" width={280} height={300} />
      </section>

      <section aria-labelledby="story-h" className="story-band">
        <div className="wrap founder">
          <figure className="founder__card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={founder.photo} alt={founder.name} width={640} height={800} />
            <figcaption>
              <strong>{founder.name}</strong>
              <span>{founder.title}</span>
            </figcaption>
          </figure>
          <div className="founder__story">
            <span className="kick">Our story</span>
            <h2 id="story-h" className="hd hd-xl">
              A vision conceived in 1987
            </h2>
            <blockquote className="founder__pull">To make LASU great is a task that must be done!</blockquote>
            {story.slice(0, storyIntroCount).map((p, i) => (
              <p key={i} className="body-text">
                {p}
              </p>
            ))}
            <details className="founder__more">
              <summary>Read the full story</summary>
              {story.slice(storyIntroCount).map((p, i) => (
                <p key={i} className="body-text">
                  {p}
                </p>
              ))}
              <p className="founder__signoff">
                {signOff.map((l) => (
                  <strong key={l}>{l}</strong>
                ))}
                <span>
                  By {founder.name}, {founder.title}
                </span>
              </p>
            </details>
          </div>
        </div>

        <div className="wrap">
          <ol className="milestones" aria-label="Milestones">
            {milestones.map((m) => (
              <li key={m.year}>
                <span className="milestones__year">{m.year}</span>
                <strong>{m.title}</strong>
                <span>{m.text}</span>
                {m.person && (
                  <span className="milestones__person">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.person.photo} alt={m.person.name} width={320} height={400} loading="lazy" />
                    <span>
                      <strong>{m.person.name}</strong>
                      <span className="meta">{m.person.role}</span>
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="wrap patrons-wrap">
          <div className="band-head">
            <h2>Those who launched it</h2>
          </div>
          <ul className="patrons">
            {patrons.map((p) => (
              <li key={p.name} className="patron">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.photo} alt={p.name} width={400} height={500} loading="lazy" />
                <div className="patron__text">
                  <span className="kick kick--sm">{p.role}</span>
                  <strong>{p.name}</strong>
                  <span className="meta">{p.note}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="What we do" className="soft-band">
        <div className="wrap what-we-do">
          <Link href={`/${sections[0]?.slug ?? ''}`} className="what">
            <span className="what__title">News</span>
            <span>{sections.map((s) => s.name).slice(0, 6).join(', ')}.</span>
          </Link>
          <Link href="/magazine" className="what">
            <span className="what__title">The magazine</span>
            <span>Issues you can read online or download.</span>
          </Link>
          <Link href="/tv" className="what">
            <span className="what__title">LASU Champion TV</span>
            <span>Video reports on YouTube.</span>
          </Link>
          <Link href="/reporters" className="what">
            <span className="what__title">Our reporters</span>
            <span>Student journalists from across LASU&apos;s faculties.</span>
          </Link>
        </div>
      </section>

      <section className="navy-band">
        <div className="wrap navy-band__row">
          <h2 className="hd hd-l">Meet the people behind the stories</h2>
          <span className="btn-row">
            <Link className="btn" href="/about/leadership">
              Our leadership
            </Link>
            <Link className="btn light" href="/ambassadors">
              Our ambassadors
            </Link>
            <Link className="btn ghost-light" href="/reporters">
              Our reporters
            </Link>
          </span>
        </div>
      </section>
    </>
  )
}
