import { PROFILE } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { translations } from '../i18n/translations'

function JalaliYear(): string {
  try {
    return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric' }).format(new Date())
  } catch {
    return '۱۴۰۴'
  }
}

function GregorianYear(): string {
  return String(new Date().getFullYear())
}

export function Footer() {
  const { lang } = useLang()
  const t = translations[lang]
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="mt-14 flex flex-wrap items-center justify-between gap-2.5 border-t border-line py-6 pb-11 text-[13px] text-mute max-md:justify-center max-md:text-center">
      <span>
        © {lang === 'fa' ? <JalaliYear /> : <GregorianYear />} — {PROFILE.name[lang]}
      </span>
      <span>{t.builtWith}</span>
      <button
        type="button"
        onClick={toTop}
        aria-label={t.backToTop}
        className="h-10 w-10 rounded-full border border-line2 bg-surface text-mute transition-all hover:-translate-y-0.5 hover:border-terra hover:text-terra"
      >
        ↑
      </button>
    </footer>
  )
}