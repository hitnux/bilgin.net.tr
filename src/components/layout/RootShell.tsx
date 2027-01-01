import { Comfortaa } from 'next/font/google'
import '@/app/globals.css'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { StarField } from '@/components/ui/StarField'
import { ScrollToTop } from '@/components/ui/ScrollToTop'

export const comfortaa = Comfortaa({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const maintenance = process.env.NEXT_PUBLIC_MAINTENANCE === 'true'
export const rootBodyClassName = `${comfortaa.variable} antialiased`
export const rootBodyStyle = maintenance
  ? {
      height: '100vh',
      overflow: 'hidden',
      margin: 0,
      touchAction: 'none',
    }
  : undefined

export function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CustomCursor />
      {!maintenance && <StarField />}
      {!maintenance && <ScrollToTop />}
      {maintenance ? children : <main className="min-h-screen">{children}</main>}
    </>
  )
}
