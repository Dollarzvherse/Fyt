// app/ClientLayout.tsx
'use client'

import { usePathname } from 'next/navigation'
import Navbar from '@/components/Navbar'

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const hideNavbar = ['/login', '/signup', '/forgot-password', '/dashboard'].includes(pathname)

  return (
    <>
      {!hideNavbar && <Navbar />}
      {children}
    </>
  )
}
