import type { ReactNode } from 'react'

export function EmailOff({ children }: { children: ReactNode }) {
  return (
    <span className="contents">
      <span
        className="contents"
        dangerouslySetInnerHTML={{ __html: '<!--email_off-->' }}
      />
      {children}
      <span
        className="contents"
        dangerouslySetInnerHTML={{ __html: '<!--/email_off-->' }}
      />
    </span>
  )
}
