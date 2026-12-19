import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'

export function useClock(): string {
  const { lang } = useLang()
  const [time, setTime] = useState('--:--')

  useEffect(() => {
    const tick = () => {
      try {
        setTime(
          new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR' : 'en-US', {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'Asia/Tehran',
          }).format(new Date()),
        )
      } catch {
        /* browser without Intl timezone support */
      }
    }
    tick()
    const id = window.setInterval(tick, 30_000)
    return () => window.clearInterval(id)
  }, [lang])

  return time
}