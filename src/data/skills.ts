import type { Localized } from '../i18n/translations'

export interface SkillGroup {
  title: Localized
  items: Localized[]
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: { en: 'Front-End', fa: 'فرانت‌اند' },
    items: [
      { en: 'HTML5 / CSS3', fa: 'HTML5 / CSS3' },
      { en: 'JavaScript (ES6+)', fa: 'JavaScript (ES6+)' },
      { en: 'React', fa: 'React' },
      { en: 'TypeScript', fa: 'TypeScript' },
    ],
  },
  {
    title: { en: 'Styling & Tools', fa: 'استایل و ابزار' },
    items: [
      { en: 'Tailwind CSS', fa: 'Tailwind CSS' },
      { en: 'Bootstrap', fa: 'Bootstrap' },
      { en: 'Git / GitHub', fa: 'Git / GitHub' },
      { en: 'Vite / VS Code', fa: 'Vite / VS Code' },
    ],
  },
  {
    title: { en: 'SEO & Digital Marketing', fa: 'سئو و دیجیتال مارکتینگ' },
    items: [
      { en: 'Keyword research & on-page SEO', fa: 'تحقیق کلمات کلیدی و سئوی داخلی صفحه' },
      { en: 'SEO content: articles & landing pages', fa: 'تولید محتوای سئو: مقاله و لندینگ پیج' },
      { en: 'Google Analytics & Search Console', fa: 'Google Analytics و Search Console' },
      { en: 'Internal linking & content planning', fa: 'لینک‌سازی داخلی و برنامه‌ریزی محتوا' },
    ],
  },
  {
    title: { en: 'Website Support & CMS', fa: 'پشتیبانی سایت و CMS' },
    items: [
      { en: 'WordPress management', fa: 'مدیریت وردپرس' },
      { en: 'Updates, backups & bug fixes', fa: 'به‌روزرسانی، بکاپ و رفع باگ' },
      { en: 'Speed & uptime monitoring', fa: 'بررسی سرعت و آپ‌تایم' },
      { en: 'Content publishing', fa: 'انتشار محتوا' },
    ],
  },
  {
    title: { en: 'CRM', fa: 'مدیریت ارتباط با مشتری (CRM)' },
    items: [
      { en: 'Lead capture & data cleaning', fa: 'ثبت لید و پاک‌سازی داده‌ها' },
      { en: 'Contact segmentation', fa: 'سگمنت‌بندی مخاطبان' },
      { en: 'Follow-ups & scheduling', fa: 'پیگیری و زمان‌بندی' },
      { en: 'Pipeline tracking & reporting', fa: 'پیگیری پایپ‌لاین و گزارش‌دهی' },
    ],
  },
  {
    title: { en: 'Crypto & Trading', fa: 'کریپتو و تریدینگ' },
    items: [
      { en: 'Chart reading', fa: 'نمودارخوانی' },
      { en: 'Technical analysis (RSI, MACD)', fa: 'تحلیل تکنیکال (RSI, MACD)' },
      { en: 'Disciplined risk control', fa: 'مدیریت ریسک منضبط' },
      { en: 'Exchange & broker concepts (MT5-style)', fa: 'مفاهیم صرافی و بروکر (سبک MT5)' },
    ],
  },
  {
    title: { en: 'Video & AI Content', fa: 'ویدیو و محتوای هوش مصنوعی' },
    items: [
      { en: 'Promo & social video editing', fa: 'ادیت ویدیوی تبلیغاتی و شبکه‌های اجتماعی' },
      { en: 'AI-generated video (script-to-video)', fa: 'ساخت ویدیو با هوش مصنوعی' },
      { en: 'MS Office', fa: 'MS Office' },
    ],
  },
]

export const LEARNING_NOTE: Localized = {
  en: '✎ Currently learning: advanced React patterns, testing and deeper TypeScript — expanding into AI & machine learning.',
  fa: '✎ در حال یادگیری: الگوهای پیشرفته React، تست‌نویسی و عمق بیشتر TypeScript.',
}

export interface Fact {
  value: Localized
  label: Localized
}

export const FACTS: Fact[] = [
  {
    value: { en: '1.5+ yrs', fa: '۱.۵+ سال' },
    label: { en: 'hands-on experience', fa: 'تجربهٔ عملی' },
  },
  {
    value: { en: '3+', fa: '۳+' },
    label: { en: 'complete projects', fa: 'پروژهٔ کامل' },
  },
  {
    value: { en: '15+', fa: '۱۵+' },
    label: { en: 'tools & technologies', fa: 'ابزار و تکنولوژی' },
  },
  {
    value: { en: '∞', fa: '∞' },
    label: { en: 'cups of coffee', fa: 'فنجان قهوه' },
  },
]

export const ROTATOR_WORDS: Record<'en' | 'fa', readonly string[]> = {
  en: ['fast', 'clean', 'responsive', 'delightful'],
  fa: ['سریع', 'تمیز', 'واکنش‌گرا', 'دوست‌داشتنی'],
}

export const TECH_MARQUEE = [
  'HTML', 'CSS', 'JAVASCRIPT', 'TYPESCRIPT', 'REACT',
  'TAILWIND', 'BOOTSTRAP', 'GIT', 'GITHUB', 'VITE',
  'SEO', 'WORDPRESS', 'CRM', 'GOOGLE ANALYTICS',
] as const