import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { SmoothScroll } from '@/components/SmoothScroll'

export const metadata: Metadata = {
  title: 'Aquatic Technologies | Commercial Pool Builders | CA AZ ID NV',
  description: 'Aquatic Technologies is a full-service commercial pool contractor with 25+ years of experience. We design and build pools, spas, water features, and cold plunges for resorts, casinos, and developments across California, Arizona, Idaho, and Nevada.',
  keywords: 'commercial pool builders, commercial pool contractors, pool construction, water features, spa construction, Orange County, Southern California, casino pools, resort pools',
  authors: [{ name: 'Aquatic Technologies' }],
  openGraph: {
    title: 'Aquatic Technologies | Commercial Pool Builders',
    description: 'We build what others can\'t. Commercial pool construction for California\'s finest resorts, casinos, and communities.',
    url: 'https://www.aquatictechnologies.com',
    siteName: 'Aquatic Technologies',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  )
}
