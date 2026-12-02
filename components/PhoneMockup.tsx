import Image from 'next/image'
import { BUSINESS, LOGOS, PACKAGES } from '@/constants'

// Illustrative phone frames that replace the template's travel-app screenshots.
// They show real site content (package prices and the WhatsApp enquiry format),
// rendered in HTML so they stay accurate when the constants change.

const PhoneFrame = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  // `className` sizes and positions the phone; the inner frame stays `relative`
  // so the notch is placed correctly without overriding the caller's positioning.
  <div className={className} aria-hidden="true">
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[48px] border-[10px] border-gray-90 bg-white shadow-2xl">
      <div className="absolute left-1/2 top-0 z-10 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-gray-90" />
      {children}
    </div>
  </div>
)

export const PackagesScreen = ({ className = '' }: { className?: string }) => (
  <PhoneFrame className={className}>
    <div className="flex flex-1 flex-col gap-4 px-6 pb-6 pt-12 text-gray-90">
      <Image src={LOGOS.headerOnLight.src} alt="" width={140} height={31} className="h-auto w-[140px]" />
      <p className="bold-32">Packages</p>
      <ul className="flex flex-col gap-3">
        {PACKAGES.slice(0, 7).map((pkg, i) => (
          <li
            key={pkg.id}
            className={`flexBetween gap-3 rounded-2xl px-4 py-3 ${
              i === 0 ? 'bg-green-90 text-white' : 'bg-gray-10/60'
            }`}
          >
            <span className="regular-14 font-semibold">{pkg.name}</span>
            <span className={`bold-16 ${i === 0 ? 'text-white' : 'text-green-50'}`}>{pkg.price}</span>
          </li>
        ))}
      </ul>
      <div className="bold-16 mt-auto rounded-full bg-green-50 py-3 text-center text-white">
        Book Your Experience
      </div>
    </div>
  </PhoneFrame>
)

export const ChatScreen = ({ className = '' }: { className?: string }) => (
  <PhoneFrame className={className}>
    <div className="flex items-center gap-3 bg-green-90 px-5 pb-4 pt-10 text-white">
      <Image src={LOGOS.badge.src} alt="" width={40} height={40} className="h-10 w-10 rounded-full" />
      <div>
        <p className="bold-16">Exquisite Camping</p>
        <p className="regular-14 text-gray-20">{BUSINESS.whatsappDisplay}</p>
      </div>
    </div>
    <div className="flex flex-1 flex-col gap-3 bg-gray-10/60 p-4 text-gray-90">
      <div className="ml-auto max-w-[90%] rounded-2xl rounded-tr-none bg-[#DCF8C6] p-4 text-[13px] leading-snug shadow-sm">
        <p>Hello Exquisite Camping,</p>
        <p className="mt-2">I would like to enquire about a booking.</p>
        <p className="mt-2">
          <strong>Package:</strong> Anniversary Setup<br />
          <strong>Booking type:</strong> Night<br />
          <strong>Guests:</strong> 2<br />
          <strong>Location:</strong> Haka Game Park<br />
          <strong>Occasion:</strong> Anniversary
        </p>
        <p className="mt-2">Please confirm availability and the next steps. Thank you.</p>
      </div>
    </div>
  </PhoneFrame>
)
