export type Lang = 'en' | 'fa'

export type Localized = Record<Lang, string>

export const translations = {
  en: {
    docTitle: 'Nick Soltani Navid — Front-End Developer & Digital Marketing',
    docDescription:
      'Portfolio of Nick Soltani Navid — front-end developer and digital marketing specialist. React, TypeScript, Tailwind CSS, SEO, website support, CRM and crypto trading.',
    available: 'Available for work',
    greetingPlain: 'Hello',
    heroA: 'I build',
    heroUnderline: 'interfaces',
    heroB: 'that are',
    heroPost: '.',
    builtWith: 'Built with React + TypeScript + Tailwind ✦',
    tabsAria: 'Site sections',
    contact: {
      email: 'Email',
      phone: 'Phone',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      copy: 'Copy',
      copied: 'Copied ✓',
      replyNote: 'I usually reply within 24 hours.',
    },
    projects: {
      githubLink: 'GitHub',
      demoLink: 'Live demo',
    },
    imageAlt: (title: string) => `${title} preview`,
    backToTop: 'Back to top',
    switchLabel: 'Switch to Persian',
  },
  fa: {
    docTitle: 'نیک سلطانی نوید — توسعه‌دهنده فرانت‌اند و دیجیتال مارکتینگ',
    docDescription:
      'پورتفولیو نیک سلطانی نوید؛ توسعه‌دهنده فرانت‌اند و متخصص دیجیتال مارکتینگ — React، TypeScript، Tailwind CSS، سئو، پشتیبانی سایت، CRM و ترید ارز دیجیتال.',
    available: 'آماده همکاری',
    greetingPlain: 'سلام',
    heroA: 'رابط‌هایی',
    heroUnderline: 'می‌سازم',
    heroB: 'که',
    heroPost: 'هستند.',
    builtWith: 'ساخته‌شده با React + TypeScript + Tailwind ✦',
    tabsAria: 'بخش‌های سایت',
    contact: {
      email: 'ایمیل',
      phone: 'تلفن',
      github: 'گیت‌هاب',
      linkedin: 'لینکدین',
      copy: 'کپی',
      copied: 'کپی شد ✓',
      replyNote: 'معمولاً ظرف ۲۴ ساعت پاسخ می‌دهم.',
    },
    projects: {
      githubLink: 'گیت‌هاب',
      demoLink: 'دمو زنده',
    },
    imageAlt: (title: string) => `نمای پروژه ${title}`,
    backToTop: 'بازگشت به بالا',
    switchLabel: 'تغییر به English',
  },
} as const

export type Translation = (typeof translations)[Lang]