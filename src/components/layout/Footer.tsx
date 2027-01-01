import Link from 'next/link'
import { getDictionary, defaultLocale, type Locale } from '@/lib/i18n'
import { EmailOff } from '@/components/ui/EmailOff'

export function Footer({ lang }: { lang: Locale }) {
  const t = getDictionary(lang)
  const home = lang === defaultLocale ? '/' : `/${lang}`

  return (
    <footer className="border-t border-white/10">
      <div className="container mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link
            href={home}
            className="flex items-center gap-2 hover:opacity-70 transition-opacity duration-300"
            aria-label="Bilgin"
          >
            <span className="flex items-center justify-center w-6 h-6 rounded-[5px] bg-white/[0.06] border border-white/30 text-white text-xs font-bold leading-none">
              b
            </span>
            <span className="text-sm font-semibold tracking-tight text-white">
              bilgin
            </span>
          </Link>

          <div className="flex items-center gap-8">
            <a
              href="https://github.com/hitnux"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/30 hover:text-white/70 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://x.com/hitnux"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/30 hover:text-white/70 transition-colors"
            >
              X
            </a>
            <Link
              href={lang === defaultLocale ? '/privacy' : `/${lang}/privacy`}
              className="text-xs text-white/30 hover:text-white/70 transition-colors"
            >
              {t.footer.privacy}
            </Link>
            <Link
              href={lang === defaultLocale ? '/legal' : `/${lang}/legal`}
              className="text-xs text-white/30 hover:text-white/70 transition-colors"
            >
              {t.footer.legal}
            </Link>
            <EmailOff>
              <a
                href="mailto:mail@bilgin.net.tr"
                className="text-xs text-white/30 hover:text-white/70 transition-colors"
              >
                mail@bilgin.net.tr
              </a>
            </EmailOff>
          </div>

          <p className="text-[11px] text-white/20">
            © {new Date().getFullYear()} Bilgin
          </p>
        </div>
      </div>
    </footer>
  )
}
