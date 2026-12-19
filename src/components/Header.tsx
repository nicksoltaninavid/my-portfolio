import { PROFILE } from '../data/profile'
import { useClock } from '../hooks/useClock'
import { useLang } from '../i18n/LanguageContext'
import { translations } from '../i18n/translations'

export function Header() {
  const { lang, toggle } = useLang()
  const t = translations[lang]
  const time = useClock()

  return (
    <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2.5 pt-8">
      <div>
        <p className="text-[1.05rem] font-bold text-ink">{PROFILE.name[lang]}</p>
        <p className="text-[13px] text-mute">{PROFILE.role[lang]}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-[12.5px] text-mute">
          {lang === 'fa' ? 'تهران' : 'Tehran'} · <span>{time}</span>
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-line2 bg-surface px-3 py-1 text-[12.5px] font-medium text-ink">
          <i className="dot-pulse h-[7px] w-[7px] rounded-full bg-terra" aria-hidden="true" />
          {t.available}
        </span>
        <button
          type="button"
          onClick={toggle}
          aria-label={t.switchLabel}
          title={t.switchLabel}
          className="inline-flex items-center gap-1.5 rounded-full border border-line2 bg-surface px-3 py-1 text-[12.5px] font-semibold text-terra transition-all hover:-translate-y-0.5 hover:border-terra"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
          {lang === 'fa' ? 'EN' : 'فارسی'}
        </button>
      </div>
    </header>
  )
}