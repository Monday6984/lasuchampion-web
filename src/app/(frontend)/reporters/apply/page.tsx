import type { Metadata } from 'next'
import Link from 'next/link'

import { ReporterApplicationForm } from '@/components/site/ReporterApplicationForm'

export const metadata: Metadata = {
  title: 'Join as a reporter',
  description: 'Apply to write for LASU Champion, the student news magazine of Lagos State University.',
}

export default function ReporterApplyPage() {
  return (
    <>
      <section className="wrap page-head">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link href="/reporters">Our Reporters</Link> / <span>Join as a reporter</span>
        </nav>
        <h1 className="page-title">Join as a reporter</h1>
        <p className="standfirst">
          Write, photograph or film for LASU Champion. Any LASU student can apply. Tell us a little about yourself and an editor will get back to
          you.
        </p>
      </section>
      <section className="wrap section contact-layout" aria-label="Application form">
        <div className="contact-layout__side">
          <h2 className="hd hd-l">How it works</h2>
          <ol className="apply-steps">
            <li>Send this form.</li>
            <li>An editor reviews your application and may ask for a short test piece.</li>
            <li>If you&apos;re accepted, you get your own reporter login to write and publish stories.</li>
          </ol>
        </div>
        <div className="contact-layout__form">
          <ReporterApplicationForm />
        </div>
      </section>
    </>
  )
}
