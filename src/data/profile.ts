import type { Lang, Localized } from '../i18n/translations'

export const PROFILE = {
  name: { en: 'Nick Soltani Navid', fa: 'نیک سلطانی نوید' } as Localized,
  firstName: { en: 'Nick', fa: 'نیک' } as Localized,
  role: {
    en: 'Front-End Developer & Digital Marketing Specialist',
    fa: 'توسعه‌دهنده فرانت‌اند و متخصص دیجیتال مارکتینگ',
  } as Localized,
  email: 'nicksoltaninavid@gmail.com',
  phone: '+98 994 182 8747',
  github: 'https://github.com/nicksoltaninavid',
  linkedin: 'https://www.linkedin.com/in/nicksoltaninavid',
} as const

export const GITHUB_LABEL = PROFILE.github.replace('https://github.com/', '')
export const LINKEDIN_LABEL = `in/${PROFILE.linkedin.split('/in/')[1] ?? ''}`

export type TabId = 'about' | 'projects' | 'skills' | 'contact'

export interface TabItem {
  id: TabId
  label: Localized
}

export const TABS: TabItem[] = [
  { id: 'about', label: { en: 'About', fa: 'درباره من' } },
  { id: 'projects', label: { en: 'Projects', fa: 'پروژه‌ها' } },
  { id: 'skills', label: { en: 'Skills', fa: 'مهارت‌ها' } },
  { id: 'contact', label: { en: 'Contact', fa: 'تماس' } },
]

export function langOf(lang: Lang): 'fa-IR' | 'en-US' {
  return lang === 'fa' ? 'fa-IR' : 'en-US'
}