import type { Metadata } from 'next'
import Link from 'next/link'

import { AboutTabs } from '@/components/site/AboutTabs'
import { missionLead, missionPullQuote, missionSections, missionSkills, motto } from '@/lib/mission'

export const metadata: Metadata = {
  title: 'Our mission · LASU Champion Press Club',
  description:
    'The mission of LASU Champion Press Club: equipping Lagos State University students with journalism and media skills, and promoting the image of the university.',
}

export default function MissionPage() {
  return (
    <>
      <AboutTabs current="/about/mission" />
      <section className="wrap mission-head">
        <span className="kick">LASU Champion Press Club</span>
        <h1 className="hd hd-xxl">Our mission</h1>
        <p className="mission-lead">{missionLead}</p>
      </section>

      <div className="wrap mission">
        <div className="mission__main">
          {missionSections.map((s) => (
            <section key={s.heading} className="mission__section" aria-labelledby={`m-${s.heading}`}>
              <h2 id={`m-${s.heading}`} className="hd hd-l">
                {s.heading}
              </h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="body-text">
                  {p}
                </p>
              ))}
            </section>
          ))}
          <p className="mission__motto">{motto}</p>
        </div>

        <aside className="mission__side">
          <div className="mission-card">
            <h2 className="rail-title">Skills we teach</h2>
            <ul className="mission-skills">
              {missionSkills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <blockquote className="mission-quote">{missionPullQuote}</blockquote>
          <div className="mission-card mission-card--join">
            <h2 className="hd hd-m">Join the club</h2>
            <p>Any bona fide LASU student can apply. Start by creating your member profile.</p>
            <span className="btn-row">
              <Link className="btn" href="/signup">
                Create your profile
              </Link>
              <Link className="btn ghost" href="/contact">
                Contact the club
              </Link>
            </span>
          </div>
        </aside>
      </div>
    </>
  )
}
