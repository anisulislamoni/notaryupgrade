import { File01Icon, Invoice01Icon, Menu01Icon, WhatsappIcon } from '@hugeicons/core-free-icons'
import { GlassButton, GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass'
import { COHESION } from '@/components/liquid-glass/engine'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { links, nav } from '../content'
import { Icon } from './Icon'

// The kit melts glass buttons that come within 6 px of each other. With a fixed header, every page
// button that scrolls past would fuse with it, so this is off for the whole site.
COHESION.on = false

const go = (href: string) => window.location.assign(href)

export function Header() {
  return (
    <>
      <div aria-hidden="true" className="edge edge-top" />
      <div aria-hidden="true" className="edge edge-bottom md:hidden" />
      <header className="fixed inset-x-0 top-0 z-40">
        <div className="shell flex items-center justify-between gap-3 pt-5 md:pt-7">
          <GlassButton asChild size="lg" pull={false} className="!px-4">
            <a href="/" aria-label="Notarybd.com, home"><img src="/images/logo.webp" alt="" width={640} height={144} className="h-8 w-auto max-w-none" /></a>
          </GlassButton>
          <nav aria-label="Main" className="max-xl:hidden">
            <GlassButtonGroup size="lg" aria-label="Sections">
              {nav.map((n) => <GlassButtonGroupItem key={n.href} asChild><a href={n.href}>{n.label}</a></GlassButtonGroupItem>)}
            </GlassButtonGroup>
          </nav>
          <div className="flex items-center gap-2.5">
            <div className="max-md:hidden">
              <GlassButton asChild size="lg"><a href={links.login}>Log in</a></GlassButton>
            </div>
            <div className="max-md:hidden">
              <GlassButton asChild size="lg" material="tinted" className="bg-primary text-white"><a href={links.register}>Notarize now</a></GlassButton>
            </div>
            <div className="xl:hidden">
              <GlassMenu>
                <GlassMenuTrigger aria-label="Menu" className="w-12 px-0"><Icon icon={Menu01Icon} /></GlassMenuTrigger>
                <GlassMenuContent align="end">
                  {nav.map((n) => <GlassMenuItem key={n.href} onSelect={() => go(n.href)}>{n.label}</GlassMenuItem>)}
                  <GlassMenuSeparator />
                  <GlassMenuItem onSelect={() => go(links.login)}>Log in</GlassMenuItem>
                  <GlassMenuItem onSelect={() => go(links.register)}>Create an account</GlassMenuItem>
                </GlassMenuContent>
              </GlassMenu>
            </div>
          </div>
        </div>
      </header>
      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-4 z-40 flex justify-center md:hidden">
        <GlassButtonGroup size="lg" aria-label="Quick actions" className="[&_a]:px-4 max-[359px]:[&_a]:px-2.5">
          <GlassButtonGroupItem asChild><a href="#fees"><Icon icon={Invoice01Icon} /> Fees</a></GlassButtonGroupItem>
          <GlassButtonGroupItem asChild><a href={links.whatsapp}><Icon icon={WhatsappIcon} /> WhatsApp</a></GlassButtonGroupItem>
          <GlassButtonGroupItem asChild><a href={links.register}><Icon icon={File01Icon} /> Notarize</a></GlassButtonGroupItem>
        </GlassButtonGroup>
      </nav>
    </>
  )
}
