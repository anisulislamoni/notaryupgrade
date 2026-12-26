import { createFileRoute } from '@tanstack/react-router'
import { Documents } from '../components/Documents'
import { Fees } from '../components/Fees'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { How } from '../components/How'
import { Questions } from '../components/Questions'
import { Recognition } from '../components/Recognition'
import { Services } from '../components/Services'
import { Verify } from '../components/Verify'

const title = 'Notarize Bangladeshi documents online | Notarybd.com'
const description =
  'Upload your document, meet a government-appointed notary public on video and receive it by email, sealed and signed. From ৳600 in Bangladesh or $35 abroad.'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: Home,
})

function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:p-3 focus:text-black">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Fees />
        <How />
        <Documents />
        <Verify />
        <Services />
        <Recognition />
        <Questions />
      </main>
      <Footer />
    </>
  )
}
