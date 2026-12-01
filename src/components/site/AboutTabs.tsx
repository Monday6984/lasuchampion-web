import Link from 'next/link'

export const ABOUT_PAGES = [
  { href: '/about', label: 'About LCPC' },
  { href: '/about/mission', label: 'Mission' },
  { href: '/about/leadership', label: 'Leadership' },
] as const

/** Tabs across the top of the About pages. */
export function AboutTabs({ current }: { current: (typeof ABOUT_PAGES)[number]['href'] }) {
  return (
    <div className="about-tabs">
      <nav aria-label="About LASU Champion" className="wrap about-tabs__row">
        {ABOUT_PAGES.map((p) => (
          <Link key={p.href} href={p.href} className="about-tabs__link" aria-current={p.href === current ? 'page' : undefined}>
            {p.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
