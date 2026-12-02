import type { Metadata } from 'next';

import './globals.css'
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { LOGOS } from '@/constants';
import { SITE_URL, absoluteUrl, asset } from '@/lib/site';

const title = 'Exquisite Camping ZW | Luxury Glamping & Outdoor Experiences in Harare'
const description =
  'Discover luxury glamping, romantic picnics and customised outdoor experiences with Exquisite Camping ZW. Explore packages and book your experience in Harare, Zimbabwe.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: absoluteUrl('/') },
  title,
  description,
  keywords: [
    'glamping in Harare',
    'luxury camping Zimbabwe',
    'romantic picnic setups Harare',
    'proposal setups Harare',
    'Haka Game Park glamping',
    'outdoor movie night Harare',
  ],
  icons: {
    icon: [{ url: asset(LOGOS.favicon), type: 'image/png', sizes: '16x16' }],
    apple: [{ url: asset(LOGOS.badge.src), sizes: '250x250' }],
  },
  openGraph: {
    title,
    description,
    siteName: 'Exquisite Camping ZW',
    locale: 'en_ZW',
    type: 'website',
    url: absoluteUrl('/'),
    images: [{ url: absoluteUrl(LOGOS.social.src), width: LOGOS.social.width, height: LOGOS.social.height, alt: 'Exquisite Camping — Relax. Explore. Enjoy.' }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        style={
          {
            '--bg-pattern': `url('${asset('/pattern.png')}')`,
            '--bg-pattern-2': `url('${asset('/pattern-bg.png')}')`,
            '--bg-feature': `url('${asset('/feature-bg.png')}')`,
          } as React.CSSProperties
        }
      >
        <Navbar />
        <main className="relative overflow-hidden">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
