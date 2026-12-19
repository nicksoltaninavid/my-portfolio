import { useState } from 'react'
import { PROFILE } from '../../data/profile'
import { FACTS, ROTATOR_WORDS } from '../../data/skills'
import { useGreeting } from '../../hooks/useGreeting'
import { useLang } from '../../i18n/LanguageContext'
import { Reveal } from '../Reveal'

function Rotator() {
  const { lang } = useLang()
  const words = [...ROTATOR_WORDS[lang], ROTATOR_WORDS[lang][0]]
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-[1.35em] overflow-hidden align-bottom text-terra"
    >
      <span key={lang} className="rot-track flex flex-col">
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="h-[1.35em] whitespace-nowrap leading-[1.35em]"
          >
            {word}
          </span>
        ))}
      </span>
    </span>
  )
}

function Avatar() {
  const { lang } = useLang()
  const [failed, setFailed] = useState(false)
  const src = `${import.meta.env.BASE_URL}profile.jpg`

  const frameClass =
    "aspect-[4/5] w-full rotate-2 rounded-[18px] border border-line2 object-cover " +
    "shadow-[0_16px_32px_-20px_rgba(33,29,22,0.4)] transition-transform duration-300 " +
    "hover:rotate-0 hover:scale-[1.02]"

  if (failed) {
    return (
      <div
        className={`${frameClass} grid place-items-center bg-surface font-display text-4xl text-mute`}
      >
        {lang === 'fa' ? 'ن.س' : 'N.S'}
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={lang === 'fa' ? `عکس ${PROFILE.name.fa}` : `${PROFILE.name.en}'s photo`}
      onError={() => setFailed(true)}
      className={frameClass}
    />
  )
}

function BioFa() {
  return (
    <>
      <p className="bio">
        سلام، من <span className="hl">{PROFILE.firstName.fa}</span> هستم <small>(متولد ۱۳۸۰)</small>؛
        دانش‌آموخته مهندسی نرم‌افزار و
        <span className="hl"> توسعه‌دهنده فرانت‌اند </span>
        علاقه‌مند به ساخت رابط‌های کاربری مدرن، سریع، ریسپانسیو و تجربه‌های کاربری جذاب هستم.
        یادگیری مداوم و تبدیل ایده‌ها به پروژه‌های واقعی، بخش مهمی از مسیر حرفه‌ای من است.
      </p>

      <p className="bio">
        در توسعه رابط‌های کاربری با
        <span className="hl font-mono" dir="ltr"> HTML, CSS, JavaScript, TypeScript, React </span>
        کار می‌کنم و برای طراحی و استایل‌دهی از
        <span className="hl font-mono" dir="ltr"> Tailwind CSS, Bootstrap </span>
        استفاده می‌کنم.
        با <span className="hl font-mono" dir="ltr">React Router</span>،
        ساختاردهی کامپوننت‌ها، طراحی صفحات ریسپانسیو و پیاده‌سازی رابط‌های کاربری
        تعاملی آشنا هستم و پروژه‌هایم را با
        <span className="hl font-mono" dir="ltr"> Git &amp; GitHub</span>{' '}
        مدیریت و توسعه می‌دهم.
      </p>

      <p className="bio">
        در کنار توسعه فرانت‌اند، یک‌ونیم سال تجربه کاری در یک شرکت حوزه‌ی کریپتو دارم؛ جایی که
        <span className="hl"> سئو و تولید محتوای سایت</span>،
        <span className="hl"> پشتیبانی و مدیریت سایت وردپرسی</span>،
        <span className="hl"> مدیریت CRM </span>
        (ثبت لید، پیگیری‌ها و گزارش پایپ‌لاین) و ساخت
        <span className="hl"> صفحات فرانت‌اند کمپین‌ها </span>
        را انجام می‌دادم. خودم هم
        <span className="hl"> تریدر فعال ارز دیجیتال </span>
        هستم و نمودارخوانی و تحلیل تکنیکال بخشی از کار روزانه‌ام است.
      </p>

      <p className="bio">
        بیشتر از هر چیز، یادگیری من با ساختن اتفاق می‌افتد؛
        پروژه می‌سازم، با چالش‌های واقعی روبه‌رو می‌شوم، مشکلات را حل می‌کنم
        و با هر پروژه تجربه بیشتری به دست می‌آورم.
        در کنار توسعه فرانت‌اند، در حال یادگیری
        <span className="hl"> هوش مصنوعی و یادگیری ماشین </span>
        <span className="hl font-mono" dir="ltr">(Machine Learning)</span>{' '}
        هستم و قصد دارم در ادامه، این دو حوزه را به هم نزدیک‌تر کنم و
        در مسیر توسعه
        <span className="hl"> اپلیکیشن‌های هوشمند و AI-powered </span>
        فعالیت کنم.
      </p>

      <p className="bio">
        هدف من این است که فقط یک توسعه‌دهنده رابط کاربری نباشم؛
        بلکه درک عمیق‌تری از فناوری‌های مدرن داشته باشم و بتوانم
        تجربه‌های کاربری را با قابلیت‌های هوش مصنوعی ترکیب کنم.
        به همین دلیل، مسیر یادگیری من در حال حاضر از
        <span className="hl"> توسعه فرانت‌اند </span>
        به سمت
        <span className="hl"> توسعه محصولات مبتنی بر هوش مصنوعی </span>
        در حال گسترش است.
      </p>
    </>
  )
}

function BioEn() {
  return (
    <>
      <p className="bio">
        Hi, I'm <span className="hl">{PROFILE.firstName.en}</span> <small>(born 2001)</small>; a
        Software Engineering graduate and
        <span className="hl"> front-end developer </span>
        passionate about building modern, fast, responsive interfaces and delightful user
        experiences. Continuous learning and turning ideas into real projects are the heart of
        my career.
      </p>

      <p className="bio">
        On the front-end I work with
        <span className="hl font-mono" dir="ltr"> HTML, CSS, JavaScript, TypeScript, React</span>,
        style with
        <span className="hl font-mono" dir="ltr"> Tailwind CSS </span>
        and
        <span className="hl font-mono" dir="ltr"> Bootstrap </span>, use
        <span className="hl font-mono" dir="ltr"> React Router</span>, build reusable components,
        responsive layouts and interactive UIs, and manage my projects with
        <span className="hl font-mono" dir="ltr"> Git &amp; GitHub</span>.
      </p>

      <p className="bio">
        Alongside front-end development, I have
        <span className="hl"> 1.5 years of experience </span>
        at a crypto-sector company, where I handled
        <span className="hl"> SEO and website content production</span>,
        <span className="hl"> WordPress website support and management</span>,
        <span className="hl"> CRM </span>
        (lead records, follow-ups and pipeline reports) and
        <span className="hl"> front-end pages for campaigns</span>.
        I'm also an <span className="hl">active crypto trader</span> — chart reading and technical
        analysis are part of my daily routine.
      </p>

      <p className="bio">
        I learn best by building: I ship projects, face real challenges, solve problems and gain
        experience with every single one. Right now I'm learning
        <span className="hl"> AI and machine learning </span>
        <span className="hl font-mono" dir="ltr">(Machine Learning)</span>{' '}
        and plan to bring front-end and AI closer together, moving toward smart,
        <span className="hl"> AI-powered applications</span>.
      </p>

      <p className="bio">
        My goal is not to be just a UI developer — I want a deeper understanding of modern
        technologies and the ability to combine great user experiences with AI capabilities.
        That is why my learning path is expanding from
        <span className="hl"> front-end development </span>
        toward
        <span className="hl"> AI-based product development</span>.
      </p>
    </>
  )
}

export function About() {
  const { lang } = useLang()
  const greeting = useGreeting()
  const t = {
    fa: { heroA: 'رابط‌هایی', heroUnderline: 'می‌سازم', heroB: 'که', heroPost: 'هستند.' },
    en: { heroA: 'I build', heroUnderline: 'interfaces', heroB: 'that are', heroPost: '.' },
  }[lang]

  return (
    <>
      <Reveal>
        <p className="mb-2.5 text-sm text-mute">{greeting} 👋</p>
      </Reveal>

      <Reveal delay={0.06}>
        <h1 className="font-display text-[clamp(2.3rem,6.5vw,3.5rem)] font-semibold leading-[1.35] text-ink">
          {t.heroA}{' '}
          <span className="relative inline-block">
            {t.heroUnderline}
            <svg
              className="uline absolute inset-x-0 -bottom-1 h-3 w-full"
              viewBox="0 0 140 12"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M4 8 C 40 3, 90 10, 136 5"
                fill="none"
                stroke="#C9431A"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </span>{' '}
          {t.heroB} <Rotator />
          {t.heroPost}
        </h1>
      </Reveal>

      <div className="mt-7 grid items-start gap-7 md:grid-cols-[1fr_230px] md:gap-10">
        <Reveal delay={0.15}>
          {lang === 'fa' ? <BioFa /> : <BioEn />}

          <div className="mt-6 flex flex-wrap gap-6 md:gap-8">
            {FACTS.map((fact) => (
              <div key={fact.label.en}>
                <b className="block font-display text-[1.7rem] font-semibold leading-tight text-terra">
                  {fact.value[lang]}
                </b>
                <span className="text-[13px] text-mute">{fact.label[lang]}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <figure className="mx-auto w-full max-w-57.5 md:max-w-none">
            <Avatar />
          </figure>
        </Reveal>
      </div>
    </>
  )
}