import { useState } from 'react'
import { GlassButton, GlassTabs } from '@/components/liquid-glass'
import { links, samples } from '../content'
import { Seal } from './Seal'

/** Paper stays white on the dark page: it is the thing being notarized. */
function Sample({ name }: { name: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[27rem] rounded-lg bg-white p-2.5 text-[#0c1f33] shadow-[0_30px_90px_-20px_rgb(0_140_255/.55)]">
      <div className="relative overflow-hidden rounded border border-[#8fc4ee] px-6 pt-4 pb-6 sm:px-8">
        <img src="/images/rosette.svg" alt="" width={500} height={500} className="pointer-events-none absolute top-[4.5rem] left-1/2 w-[22rem] max-w-none -translate-x-1/2 opacity-45" />
        <div className="band -mx-8 -mt-2 mb-3 opacity-80" />
        <div className="relative">
          <p className="text-sm text-[#4a5e74]">Sample document</p>
          <p className="mt-0.5 min-h-16 text-2xl leading-tight font-semibold tracking-[-0.035em] sm:text-[1.7rem]">{name}</p>
          <div aria-hidden="true" className="mt-3 grid gap-2.5">
            {['w-full', 'w-11/12', 'w-full', 'w-3/5'].map((w, i) => <span key={i} className={`h-2 rounded-full bg-[#cfdeea] ${w}`} />)}
          </div>
          <div className="mt-8 flex items-end justify-between gap-4">
            <div>
              <svg viewBox="0 0 170 56" aria-hidden="true" className="signature w-36 text-primary sm:w-40">
                <path pathLength={1} d="M6 41C18 12 31 4 32 14c1 12-19 33-12 34 9 1 18-30 27-29 7 1-7 24 1 24 9 0 14-22 21-20 6 2-5 19 3 18 9-1 13-17 20-15 6 2-3 14 5 13 13-1 25-12 65-19" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
              </svg>
              <p className="border-t border-current pt-1.5 text-sm leading-snug">Digital signature of<br />the notary public</p>
            </div>
            <img src="/images/verify-qr.svg" alt="QR code that opens the Notarybd document checker" width={96} height={96} className="size-20 sm:size-24" />
          </div>
        </div>
      </div>
      <Seal className="seal absolute top-[23%] -right-3 w-28 sm:-right-8 sm:w-36" />
    </div>
  )
}

export function Hero() {
  const [name, setName] = useState(samples[0].value)
  return (
    <section className="scene mt-2 md:mt-3">
      <img src="/images/rosette.svg" alt="" width={500} height={500} className="absolute top-1/2 right-0 -z-10 w-[62rem] max-w-none translate-x-[22%] -translate-y-1/2 opacity-20 max-lg:top-auto max-lg:bottom-0 max-lg:translate-y-[32%]" />
      <div className="shell grid min-h-[calc(100svh-1.5rem)] grid-cols-[minmax(0,1fr)] items-center gap-14 pt-32 pb-28 md:pb-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p lang="bn" className="text-lg text-mute md:text-xl">অনলাইনে ডকুমেন্ট নোটারী সার্ভিস</p>
          <h1 className="mt-3 text-[clamp(2.6rem,min(6vw,10svh),5.1rem)] leading-[.99] font-semibold tracking-[-0.055em] md:max-lg:text-7xl">Notarize Bangladeshi documents online</h1>
          <p className="mt-7 max-w-lg text-lg text-mute">
            Upload your document, meet a government-appointed notary on video, and get it back by email, sealed and signed. From Bangladesh or anywhere abroad.
          </p>
          <div data-glass-skip="" className="mt-8 flex flex-col gap-3 sm:flex-row">
            <GlassButton asChild size="lg" material="tinted" className="bg-primary text-white max-sm:w-full"><a href={links.register}>Notarize a document</a></GlassButton>
            <GlassButton asChild size="lg" className="max-sm:w-full"><a href="#fees">Work out your fee</a></GlassButton>
          </div>
          <p className="mt-6 max-w-md text-mute">From ৳600 in Bangladesh or $35 abroad. You pay only if the notarization succeeds.</p>
        </div>
        <div>
          <Sample key={name} name={name} />
          <div data-glass-skip="" className="mt-8 flex justify-center">
            <GlassTabs aria-label="Sample document" size="lg" className="max-sm:w-full max-sm:[&_button]:min-w-0 max-sm:[&_button]:flex-auto max-sm:[&_button]:px-1 min-[360px]:max-sm:[&_button]:text-sm max-[359px]:[&_button]:!px-0.5 max-[359px]:[&_button]:!text-xs" options={samples} value={name} onValueChange={setName} />
          </div>
        </div>
      </div>
    </section>
  )
}
