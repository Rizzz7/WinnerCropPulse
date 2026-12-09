import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Dashboard — CropPulse' }

export default function DashboardPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 px-5 text-center">
      <h1 className="text-4xl font-extrabold text-balance">The CropPulse dashboard is coming soon.</h1>
      <p className="max-w-md leading-relaxed text-muted-foreground">
        This page is a placeholder for the proposed field monitoring dashboard.
      </p>
      <a href="/" className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground">
        Back to home
      </a>
    </main>
  )
}
