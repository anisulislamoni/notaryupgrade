import { PlusSignIcon } from '@hugeicons/core-free-icons'
import { links, questions } from '../content'
import { Icon } from './Icon'

export function Questions() {
  return (
    <section id="questions" className="shell grid grid-cols-[minmax(0,1fr)] gap-10 py-24 md:py-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-20">
      <div>
        <h2 className="title">Questions people ask</h2>
        <p className="mt-6 text-lg text-mute">Something else? <a href={links.whatsapp} className="link">Ask on WhatsApp</a> or <a href={links.faq} className="link">read the full list</a>.</p>
      </div>
      <div className="border-t border-line">
        {questions.map((x) => (
          <details key={x.q} name="faq" className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg leading-snug font-semibold md:text-xl">
              {x.q}
              <Icon icon={PlusSignIcon} className="size-6 shrink-0 text-focus transition-transform group-open:rotate-45" />
            </summary>
            <p className="max-w-2xl pb-6 text-lg text-mute">{x.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
