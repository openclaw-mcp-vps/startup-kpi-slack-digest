import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'KPI Digest — Daily Startup KPI Summaries in Slack',
  description: 'Pulls key metrics from Stripe, Google Analytics, and more. Posts a daily KPI digest to your Slack channels automatically.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1331d5d1-aa7b-4ff4-a08c-891738d28058"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
