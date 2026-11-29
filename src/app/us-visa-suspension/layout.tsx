/**
 * US Visa Suspension Layout
 *
 * Metadata and SEO for the US visa suspension page
 */

import type { Metadata } from 'next'
import { pageMeta } from '@/lib/site'

export const metadata: Metadata = pageMeta({
  title: 'US Immigrant Visa Suspension | TourWiseAI',
  description:
    'The US immigrant visa pause for 75 countries (Jan 21 – Aug 21, 2026) was vacated by a federal court in CLINIC v. Rubio and is no longer in effect.',
  path: '/us-visa-suspension',
})

export default function USVisaSuspensionLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
