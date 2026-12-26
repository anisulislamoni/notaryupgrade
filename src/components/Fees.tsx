import { useState } from 'react'
import { GlassButton, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { fees, links } from '../content'

const taka = (n: number) => `৳${n.toLocaleString('en-US')}`
const places = [{ value: 'bd', label: 'In Bangladesh' }, { value: 'abroad', label: 'Abroad' }] as const

const START = 3

export function Fees() {
  const [pages, setPages] = useState(START)
  const [place, setPlace] = useState<'bd' | 'abroad'>('bd')
  const abroad = place === 'abroad'
  const tier = fees.find((f) => pages <= f.to) ?? fees[fees.length - 1]

  return (
    <section id="fees" className="pt-24 md:pt-32">
      <div className="shell"><h2 className="title max-w-3xl">One fee, set by the number of pages</h2></div>
      <div className="scene mt-10 md:mt-14">
        <div className="shell grid grid-cols-[minmax(0,1fr)] gap-12 py-10 md:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <p className="mb-3 font-semibold">Where are you now?</p>
            <div data-glass-skip="">
              <GlassTabs aria-label="Where are you now?" size="lg" options={places} value={place} onValueChange={setPlace} />
            </div>
            {/* `value` is only the starting point: fed back, quick key presses are overwritten by the value before them. */}
            <div className="mt-9 [&_div:has(>label)]:px-0 [&_label]:text-base [&_label]:font-semibold [&_label+*]:text-2xl [&_label+*]:font-semibold [&_label+*]:!text-white">
              <RangeSlider label="Pages in your document" size="lg" lensScale={0.7} color="#1f8bff" min={1} max={100} value={START} onChange={setPages} />
            </div>
            <div aria-live="polite" className="mt-8">
              <p className="text-[clamp(4rem,9vw,7.5rem)] leading-none font-semibold tracking-[-0.06em]">{abroad ? `$${tier.usd}` : taka(tier.bd)}</p>
              <p className="mt-3 text-mute">For {tier.from} to {tier.to} pages, notary’s fee included.</p>
            </div>
            <div data-glass-skip="" className="mt-8">
              <GlassButton asChild size="lg" material="tinted" className="bg-primary text-white max-sm:w-full"><a href={links.register}>Start with this document</a></GlassButton>
            </div>
            {abroad && <p className="mt-6 max-w-md text-mute">If you live abroad, register and order yourself, from where you live. Nobody in Bangladesh can do it for you.</p>}
          </div>
          <div className="self-center">
            <table className="w-full text-left">
              <caption className="sr-only">Notarization fee by number of pages</caption>
              <thead>
                <tr className="text-mute">
                  <th scope="col" className="pb-3 font-normal">Pages</th>
                  <th scope="col" className="pb-3 text-right font-normal">In Bangladesh</th>
                  <th scope="col" className="pb-3 text-right font-normal">Abroad</th>
                </tr>
              </thead>
              <tbody className="text-lg">
                {fees.map((f) => {
                  const on = f === tier
                  const cell = (hit: boolean) => `py-3.5 text-right tabular-nums ${hit ? 'font-semibold text-white' : 'text-mute'}`
                  return (
                    <tr key={f.from} className="border-t border-line">
                      <th scope="row" className={`py-3.5 ${on ? 'font-semibold' : 'font-normal text-mute'}`}>{f.from} to {f.to}</th>
                      <td className={cell(on && !abroad)}>{taka(f.bd)}</td>
                      <td className={cell(on && abroad)}>${f.usd}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <p className="border-t border-line pt-5 text-mute">More than 100 pages? <a href={links.email} className="link">Email us for a quote</a></p>
          </div>
        </div>
      </div>
    </section>
  )
}
