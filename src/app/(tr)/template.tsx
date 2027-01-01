import { PageTransition } from '@/components/layout/PageTransition'

export default function TrTemplate({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>
}
