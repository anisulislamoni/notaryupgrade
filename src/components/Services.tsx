import { ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { services } from '../content'
import { Icon } from './Icon'

export function Services() {
  return (
    <section id="services" className="shell pb-24 md:pb-36">
      <h2 className="title">Other things we do</h2>
      <ul className="mt-8 border-t border-line">
        {services.map((s) => (
          <li key={s.title} className="border-b border-line">
            <a href={s.href} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 md:grid-cols-[1fr_1.35fr_auto]">
              <h3 className="text-xl leading-snug font-semibold tracking-[-0.03em] group-hover:text-focus md:text-2xl">{s.title}</h3>
              <p className="text-mute max-md:col-start-1 max-md:row-start-2">{s.text}</p>
              <Icon icon={ArrowRight02Icon} className="size-6 text-focus transition-transform group-hover:translate-x-1 max-md:row-span-2 max-md:row-start-1 max-md:col-start-2" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
