import { GlassButton } from '@/components/liquid-glass'
import { links } from '../content'

export function Verify() {
  return (
    <section id="verify" className="shell grid grid-cols-[minmax(0,1fr)] items-center gap-12 py-24 md:py-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-20">
      <div className="relative grid place-items-center overflow-hidden rounded-[1.75rem] bg-panel py-16 md:rounded-[2.75rem]">
        <img src="/images/rosette.svg" alt="" width={500} height={500} loading="lazy" className="absolute w-[34rem] max-w-none opacity-45" />
        <img src="/images/verify-qr.svg" alt="QR code that opens the Notarybd document checker" width={200} height={200} loading="lazy" className="relative size-48 rounded-lg" />
      </div>
      <div>
        <h2 className="title max-w-xl">Anyone can check that it’s real</h2>
        <p className="mt-6 max-w-xl text-lg text-mute">
          Every document we notarize carries a QR code and its own ID. A visa officer, employer or university can scan the code, or enter the ID on our website, and see the record. A digital certificate seals the file, so tampering shows.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <div data-glass-skip="" className="max-sm:w-full"><GlassButton asChild size="lg" material="tinted" className="bg-primary text-white max-sm:w-full"><a href={links.verify}>Check a document</a></GlassButton></div>
          <a href={links.signature} className="link py-2">How to check the digital signature</a>
        </div>
      </div>
    </section>
  )
}
