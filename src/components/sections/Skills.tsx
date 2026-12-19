import { LEARNING_NOTE, SKILL_GROUPS } from '../../data/skills'
import { useLang } from '../../i18n/LanguageContext'
import { Reveal } from '../Reveal'

export function Skills() {
  const { lang } = useLang()

  return (
    <div className="grid gap-7 md:grid-cols-2 md:gap-x-11">
      {SKILL_GROUPS.map((group, i) => (
        <Reveal key={group.title.en} delay={i * 0.06}>
          <h3 className="mb-2 text-xs font-bold tracking-wide text-mute">{group.title[lang]}</h3>
          <ul>
            {group.items.map((item) => (
              <li key={item.en} className="skill-row">
                <span className="dot" aria-hidden="true" />
                {item[lang]}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}

      <Reveal delay={0.2} className="md:col-span-2">
        <p className="rounded-xl bg-terra-soft px-4 py-3 text-[13.5px]">{LEARNING_NOTE[lang]}</p>
      </Reveal>
    </div>
  )
}