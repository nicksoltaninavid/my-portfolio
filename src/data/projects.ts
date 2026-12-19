import type { Localized } from '../i18n/translations'

export interface Project {
  id: string
  idx: Localized
  title: Localized
  year: string
  description: Localized
  tech: string[]
  github: string
  demo: string
}

export const PROJECTS: Project[] = [
  {
    id: 'liora',
    idx: { en: '01', fa: '۰۱' },
    title: { en: 'Liora — Skincare Online Store', fa: 'لیورا — فروشگاه آنلاین مراقبت پوست' },
    year: '2025',
    description: {
      en: 'A modern storefront interface focused on responsive design, reusable components, clear product presentation and a clean shopping experience.',
      fa: 'رابط فروشگاهی مدرن با تمرکز روی طراحی واکنش‌گرا، کامپوننت‌های قابل استفاده مجدد، معرفی درست محصول و تجربه خرید تمیز.',
    },
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/nicksoltaninavid/liora-',
    demo: 'https://liora-pearl.vercel.app/',
  },
  {
    id: 'persian-calendar',
    idx: { en: '02', fa: '۰۲' },
    title: { en: 'Persian (Jalali) Calendar', fa: 'تقویم شمسی' },
    year: '2025',
    description: {
      en: 'A Jalali calendar app with single-date and range selection, day notes with edit and delete, and an interactive interface.',
      fa: 'اپلیکیشن تقویم جلالی با انتخاب تاریخ تکی و بازه، یادداشت‌گذاری برای روزها، ویرایش و حذف یادداشت‌ها و رابطی تعاملی.',
    },
    tech: ['React', 'react-multi-date-picker', 'Tailwind CSS'],
    github: 'https://github.com/nicksoltaninavid/persian-calendar',
    demo: 'https://persian-calendar-neon.vercel.app/',
  },
  {
    id: 'plant-store',
    idx: { en: '03', fa: '۰۳' },
    title: { en: 'Plant Store', fa: 'فروشگاه گیاه' },
    year: '2024',
    description: {
      en: 'A responsive store with reusable React components, sliders, mobile-friendly navigation and responsive layouts.',
      fa: 'فروشگاه واکنش‌گرا با کامپوننت‌های قابل استفاده مجدد React، اسلایدر، ناوبری موبایل‌پسند و چیدمان‌های ریسپانسیو.',
    },
    tech: ['React', 'Vite', 'Bootstrap', 'Swiper'],
    github: 'https://github.com/nicksoltaninavid/plant-store-react',
    demo: 'https://plant-store-react.vercel.app/',
  },
]