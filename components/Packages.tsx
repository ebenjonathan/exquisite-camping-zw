'use client'

import Image from 'next/image'
import { PACKAGES, Package, packageEnquiryMessage, whatsappLink } from '@/constants'
import Button from './Button'
import Photo from './Photo'

export const SELECT_PACKAGE_EVENT = 'exquisite:select-package'

const selectPackage = (name: string) => {
  window.dispatchEvent(new CustomEvent(SELECT_PACKAGE_EVENT, { detail: name }))
}

const Packages = () => {
  return (
    <section id="packages" className="flexCenter flex-col scroll-mt-10">
      <div className="padding-container max-container w-full pb-24">
        <Image src="/camp.svg" alt="" width={50} height={50} />
        <p className="uppercase regular-18 -mt-1 mb-3 text-green-50">
          Packages & prices
        </p>
        <div className="flex flex-wrap justify-between gap-5 lg:gap-10">
          <h2 className="bold-40 lg:bold-64 xl:max-w-[520px]">Choose Your Experience</h2>
          <p className="regular-16 text-gray-30 xl:max-w-[520px]">
            Every package is set up and packed away by our team. Prices are in USD and cover the Exquisite Camping setup only — venue entrance fees and venue activities are paid separately. All bookings are subject to availability and confirmation, and a 50% deposit secures your date. See our <a href="#policies" className="font-semibold text-green-50 underline underline-offset-4">booking information</a> for times and terms.
          </p>
        </div>

        <ul className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </ul>
      </div>
    </section>
  )
}

const PackageCard = ({ pkg }: { pkg: Package }) => {
  const dark = pkg.featured

  return (
    <li
      className={`flex flex-col overflow-hidden rounded-3xl border shadow-md ${
        dark ? 'border-green-90 bg-green-90 text-white' : 'bg-white'
      }`}
    >
      <Photo
        photo={pkg.image}
        alt={pkg.imageAlt}
        sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
        className="h-[220px] w-full object-cover"
      />
      <div className="flex flex-1 flex-col gap-6 p-8">
      <div className="flex flex-col gap-2">
        <div className="flexBetween gap-3">
          <h3 className="bold-20">{pkg.name}</h3>
          {dark && (
            <span className="regular-14 rounded-full bg-green-50 px-3 py-1 text-white">Signature setup</span>
          )}
        </div>
        <p className={`regular-14 ${dark ? 'text-gray-20' : 'text-green-50'}`}>{pkg.audience}</p>
      </div>

      <p className="bold-40">
        {pkg.price}
        {pkg.priceNote && (
          <span className={`regular-16 ml-2 ${dark ? 'text-gray-20' : 'text-gray-30'}`}>{pkg.priceNote}</span>
        )}
      </p>

      <p className={`regular-16 ${dark ? 'text-gray-10' : 'text-gray-30'}`}>{pkg.description}</p>

      {pkg.inclusions && (
        <div>
          <p className="bold-16">{pkg.inclusionsLabel}</p>
          <ul className="mt-3 flex flex-col gap-2">
            {pkg.inclusions.map((item) => (
              <li key={item} className={`regular-14 flex items-start gap-2 ${dark ? 'text-gray-10' : 'text-gray-50'}`}>
                <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-green-50" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {pkg.note && (
        <p className={`regular-14 italic ${dark ? 'text-gray-20' : 'text-gray-30'}`}>{pkg.note}</p>
      )}

      <div className="mt-auto flex flex-col gap-3 pt-2">
        <Button
          title="Book This Package"
          variant={dark ? 'btn_white' : 'btn_dark_green'}
          href="#booking"
          full
          onClick={() => selectPackage(pkg.name)}
        />
        <a
          href={whatsappLink(packageEnquiryMessage(pkg.name))}
          target="_blank"
          rel="noopener noreferrer"
          className={`regular-14 flexCenter gap-2 py-1 font-semibold transition-all hover:underline ${
            dark ? 'text-white' : 'text-green-50'
          }`}
        >
          <Image src={dark ? '/whatsapp.svg' : '/whatsapp-green.svg'} alt="" width={18} height={18} />
          Enquire on WhatsApp
        </a>
      </div>
      </div>
    </li>
  )
}

export default Packages
