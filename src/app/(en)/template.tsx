import { PageTransition } from '@/components/layout/PageTransition'

export default function EnTemplate({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>
}
