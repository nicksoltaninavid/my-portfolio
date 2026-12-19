import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { translations } from '../i18n/translations'

export function useGreeting(): string {
  const { lang } = useLang()
  const [greeting, setGreeting] = useState<string>(translations[lang].greetingPlain)

  useEffect(() => {
    try {
      const hour = parseInt(
        new Intl.DateTimeFormat('en-US', {
          hour: 'numeric',
          hour12: false,
          timeZone: 'Asia/Tehran',
        }).format(new Date()),
        10,
      )
      let g: string
      if (lang === 'fa') {
        g =
          hour >= 5 && hour < 12 ? 'صبح بخیر'
          : hour >= 12 && hour < 14 ? 'ظهر بخیر'
          : hour >= 14 && hour < 19 ? 'عصر بخیر'
          : 'شب بخیر'
      } else {
        g =
          hour >= 5 && hour < 12 ? 'Good morning'
          : hour >= 12 && hour < 17 ? 'Good afternoon'
          : 'Good evening'
      }
      setGreeting(g)
    } catch {
      setGreeting(translations[lang].greetingPlain)
    }
  }, [lang])

  return greeting
}