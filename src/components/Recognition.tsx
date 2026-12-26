import { GlassCard } from '@/components/liquid-glass'
import { accreditors, links } from '../content'

export function Recognition() {
  return (
    <section id="recognition" className="scene">
      <div className="band-dark opacity-40" aria-hidden="true" />
      <div className="shell grid grid-cols-[minmax(0,1fr)] items-center gap-12 pt-10 pb-16 md:pb-24 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 className="title">Winner of the National Digital Bangladesh Award 2021</h2>
          <p className="mt-6 max-w-xl text-lg text-mute">The award recognised Notarybd.com for tackling forged seals, forged signatures and altered documents.</p>
          <p className="mt-10 font-semibold">Award accredited by</p>
          <ul className="mt-4 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            {accreditors.map((a) => (
              <li key={a.alt} className="h-24 rounded-2xl bg-white p-3"><img src={a.src} alt={a.alt} width={a.w} height={a.h} loading="lazy" className="size-full object-contain" /></li>
            ))}
          </ul>
          <p className="mt-8 text-mute">Government Digital Business ID 227432521. <a href={links.recognition} className="link">See the certificates</a></p>
        </div>
        <div className="relative max-lg:max-w-md">
          <img src="/images/founder-portrait.webp" alt="Barrister M. Rafiqul Islam Chowdhury" width={1026} height={1326} loading="lazy" className="aspect-[4/5] w-full rounded-[1.75rem] object-cover object-top md:rounded-[2.25rem]" />
          <GlassCard className="absolute inset-x-3 bottom-3 rounded-[1.25rem] p-4 sm:p-5 md:rounded-[1.6rem]">
            <p className="text-lg leading-tight font-semibold">Barrister M. Rafiqul Islam Chowdhury</p>
            <p className="mt-1 leading-snug">Lawyer, notary and inventor of the platform</p>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
