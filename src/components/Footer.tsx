import { GlassButton } from '@/components/liquid-glass'
import { footerLinks, links, offices } from '../content'

export function Footer() {
  return (
    <footer>
      <div className="scene !bg-primary">
        <div className="shell flex flex-col justify-between gap-7 py-14 md:flex-row md:items-center md:py-20">
          <h2 className="title max-w-2xl">Have your document and ID to hand?</h2>
          <div data-glass-skip="" className="shrink-0"><GlassButton asChild size="lg" material="tinted" className="bg-white !text-black max-sm:w-full"><a href={links.register}>Notarize a document</a></GlassButton></div>
        </div>
      </div>
      <div className="shell pt-16 pb-28 md:pb-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          <div className="max-lg:col-span-2">
            <img src="/images/logo.webp" alt="Notarybd.com" width={520} height={117} loading="lazy" className="h-11 w-auto" />
            <p lang="bn" className="mt-4 text-mute">অনলাইনে ডকুমেন্ট নোটারী সার্ভিস</p>
            <p className="mt-3"><a href={links.email} className="link">support@notarybd.com</a></p>
          </div>
          {footerLinks.map((c) => (
            <div key={c.title} className="max-lg:[&:nth-child(2)]:row-span-2">
              <h3 className="font-semibold">{c.title}</h3>
              <ul className="mt-2 text-mute">{c.links.map((l) => <li key={l.label}><a href={l.href} className="inline-block py-1.5 hover:text-white hover:underline">{l.label}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <ul className="mt-12 grid gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-3 lg:grid-cols-4">
          {offices.map((o) => (
            <li key={o.city}>
              <h3 className="font-semibold">{o.city}</h3>
              <address className="mt-1 text-mute not-italic">{o.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
            </li>
          ))}
        </ul>
        <p className="mt-10 border-t border-line pt-6 text-mute">© 2026 Notarybd Services</p>
      </div>
    </footer>
  )
}
