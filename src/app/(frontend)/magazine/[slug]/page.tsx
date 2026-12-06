import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { MagazineView } from '@/components/site/MagazineView'
import { getIssueBySlug, mediaUrl, shareImage } from '@/lib/data'

export const revalidate = 300

export async function generateStaticParams() {
  return []
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const issue = await getIssueBySlug((await params).slug)
  if (!issue) return {}
  const images = shareImage(issue.cover, issue.title)
  return {
    title: `Issue ${issue.issueNumber}: ${issue.title}`,
    description: issue.summary ?? undefined,
    openGraph: { siteName: 'LASU Champion', url: `/magazine/${issue.slug}`, title: issue.title, description: issue.summary ?? undefined, images },
    twitter: { card: 'summary_large_image', title: issue.title, description: issue.summary ?? undefined, images },
  }
}

export default async function IssuePage({ params }: Props) {
  const issue = await getIssueBySlug((await params).slug)
  if (!issue) notFound()
  return <MagazineView issue={issue} />
}
