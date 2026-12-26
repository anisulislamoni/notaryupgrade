import { Tick02Icon } from '@hugeicons/core-free-icons'
import { links, needs, steps } from '../content'
import { Icon } from './Icon'

export function How() {
  return (
    <section id="how" className="shell grid grid-cols-[minmax(0,1fr)] gap-14 py-24 md:py-36 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-20">
      <div>
        <h2 className="title">How it works</h2>
        <ol className="mt-10 md:mt-12">
          {steps.map((s, i) => (
            <li key={s.title} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 pb-10 last:pb-0">
              {i < steps.length - 1 && <span aria-hidden="true" className="absolute top-12 bottom-0 left-6 w-px bg-line" />}
              <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-primary text-xl font-semibold text-white">{i + 1}</span>
              <div className="pt-1.5">
                <h3 className="text-2xl leading-snug font-semibold tracking-[-0.03em] md:text-3xl">{s.title}</h3>
                <p className="mt-2 max-w-lg text-lg text-mute">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="self-start rounded-[1.75rem] border border-line bg-raised p-6 sm:p-10 md:rounded-[2.25rem] lg:mt-2">
        <h3 className="text-2xl font-semibold tracking-[-0.03em]">Have these ready</h3>
        <ul className="mt-5 grid gap-4">
          {needs.map((n) => <li key={n} className="flex gap-3"><Icon icon={Tick02Icon} className="size-6 shrink-0 text-focus" />{n}</li>)}
        </ul>
        <p className="mt-6 border-t border-line pt-5 text-mute">Want to see a finished one? <a href={links.sample} className="link">View notarized samples</a></p>
      </div>
    </section>
  )
}
