import type { Metadata } from 'next'
import { AdminShell } from '@/components/admin/AdminShell'

export const metadata: Metadata = {
  title: 'Admin Dashboard | IC2026',
  robots: { index: false, follow: false },
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <style>{`
        /* Hide site navbar and footer in admin */
        body > nav, body > footer, .smooth-scroll-wrapper,
        header:not([data-admin]) { display: none !important; }
        body > main.min-h-screen { min-height: unset !important; padding: 0 !important; }
        /* Fix admin scroll — override any body overflow locks */
        .admin-shell { position: fixed !important; inset: 0 !important; z-index: 40; }
      `}</style>
      <AdminShell>{children}</AdminShell>
    </>
  )
}
