import { Cancel01Icon, Search01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { accepted, links, refused } from '../content'
import { Icon } from './Icon'

type Doc = { name: string; also?: string }
const find = (list: Doc[], q: string) => {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  return list.filter((d) => {
    const own = `${d.name} ${d.also ?? ''}`.toLowerCase().split(/[^a-z]+/)
    return words.every((w) => own.some((o) => o.startsWith(w)))
  })
}

export function Documents() {
  const [q, setQ] = useState('')
  const [all, setAll] = useState(false)
  const short = !all && !q // on phones the full list starts folded
  const yes = find(accepted, q)
  const no = find(refused, q)
  const none = !yes.length && !no.length
  return (
    <section id="documents" className="scene">
      <div className="shell py-20 md:py-28">
        <h2 className="title max-w-2xl">Can we notarize yours?</h2>
        <div className="mt-8 max-w-xl">
          <label htmlFor="doc" className="mb-2 block font-semibold">Type the name of your document</label>
          <div data-glass-skip=""><GlassInput id="doc" size="lg" className="w-full" start={<Icon icon={Search01Icon} />} clearLabel="Clear" onValueChange={(v) => setQ(v)} placeholder="For example, birth certificate" /></div>
        </div>
        <p role="status" className="sr-only">{q && (none ? 'Not on our list' : `${yes.length} accepted, ${no.length} not accepted`)}</p>
        {none ? (
          <p className="mt-10 max-w-xl text-lg">“{q}” isn’t on our list. <a href={links.email} className="link">Email us</a> or <a href={links.whatsapp} className="link">ask on WhatsApp</a>, and we’ll tell you if a notary can take it.</p>
        ) : (
          <div className="mt-10 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
            {yes.length > 0 && (
              <div className="rounded-[1.75rem] bg-raised p-6 sm:p-9">
                <h3 className="flex items-center gap-2.5 text-xl font-semibold text-yes"><Icon icon={Tick02Icon} className="size-6" />Yes, online</h3>
                <ul className="mt-4 gap-x-10 sm:columns-2">
                  {yes.map((d, i) => <li key={d.name} className={`${short && i > 7 ? 'max-sm:hidden' : ''} break-inside-avoid border-b border-line py-2.5 leading-snug`}>{d.name}</li>)}
                </ul>
                {short && <div data-glass-skip="" className="mt-5 sm:hidden"><GlassButton size="lg" className="w-full" onClick={() => setAll(true)}>Show all {accepted.length} documents</GlassButton></div>}
              </div>
            )}
            {no.length > 0 && (
              <div className="rounded-[1.75rem] bg-raised p-6 sm:p-9">
                <h3 className="flex items-center gap-2.5 text-xl font-semibold text-no"><Icon icon={Cancel01Icon} className="size-6" />Not online</h3>
                <ul className="mt-4">
                  {no.map((d) => <li key={d.name} className="border-b border-line py-2.5 leading-snug">{d.name}</li>)}
                </ul>
                <p className="mt-5 text-mute">Foreign or U.S. document? Use our sister platform, <a href={links.usa} className="link">OnlineNotaryUSA.com</a></p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
