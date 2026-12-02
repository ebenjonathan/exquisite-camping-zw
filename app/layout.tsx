import type { Metadata } from 'next';

import './globals.css'
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { LOGOS } from '@/constants';

const title = 'Exquisite Camping ZW | Luxury Glamping & Outdoor Experiences in Harare'
const description =
  'Discover luxury glamping, romantic picnics and customised outdoor experiences with Exquisite Camping ZW. Explore packages and book your experience in Harare, Zimbabwe.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.exquisitecamping.co.zw'),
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
    icon: [{ url: LOGOS.favicon, type: 'image/png', sizes: '16x16' }],
    apple: [{ url: LOGOS.badge.src, sizes: '250x250' }],
  },
  openGraph: {
    title,
    description,
    siteName: 'Exquisite Camping ZW',
    locale: 'en_ZW',
    type: 'website',
    images: [{ url: LOGOS.social.src, width: LOGOS.social.width, height: LOGOS.social.height, alt: 'Exquisite Camping — Relax. Explore. Enjoy.' }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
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
