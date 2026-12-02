import Image from 'next/image'
import React from 'react'
import { IMAGES, LOCATIONS } from '@/constants'
import Photo from './Photo'

const Guide = () => {
  return (
    <section id="locations" className="flexCenter flex-col scroll-mt-10">
      <div className="padding-container max-container w-full pb-24">
        <Image src="/camp.svg" alt="" width={50} height={50} />
        <p className="uppercase regular-18 -mt-1 mb-3 text-green-50">
          Where we set up
        </p>
        <div className="flex flex-wrap justify-between gap-5 lg:gap-10">
          <h2 className="bold-40 lg:bold-64 xl:max-w-[390px]">Your Outdoor Escape</h2>
          <p className="regular-16 text-gray-30 xl:max-w-[520px]">Book a setup at one of our partner venues around Harare — from game park views at Haka Game Park to lakeside days at Wingate Powerboat Club on Lake Chivero — or ask us to bring the experience to a location of your choice. We provide the setup; each venue is a separate operation with its own entrance fees and activities.</p>
        </div>
      </div>

      <div className="flexCenter max-container relative w-full">
        <Photo
          photo={IMAGES.locations}
          sizes="(min-width: 1440px) 1440px, 100vw"
          className="aspect-[1440/580] w-full object-cover 2xl:rounded-5xl"
        />

        <div className="absolute flex bg-white py-8 pl-5 pr-7 gap-3 rounded-3xl border shadow-md md:left-[5%] lg:top-20">
          <Image
            src="/meter.svg"
            alt=""
            width={16}
            height={158}
            className="h-full w-auto"
          />
          <div className="flexBetween flex-col">
            <div className='flex w-full flex-col'>
              <div className="flexBetween w-full gap-4">
                <p className="regular-16 text-gray-20">Featured venue</p>
                <p className="bold-16 text-green-50">Msasa</p>
              </div>
              <p className="bold-20 mt-2">Haka Game Park</p>
            </div>

            <div className='flex w-full flex-col'>
              <div className="flexBetween w-full gap-4">
                <p className="regular-16 text-gray-20">Also at</p>
                <p className="bold-16 text-green-50">Lake Chivero</p>
              </div>
              <h3 className="bold-20 mt-2 whitespace-nowrap">Wingate Powerboat Club</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="padding-container max-container w-full pb-24 pt-14">
        <ul className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {LOCATIONS.map((location) => (
            <li key={location.key} className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-green-50 p-3">
                  <Image src="/location.svg" alt="" width={18} height={18} />
                </div>
                <div>
                  <h3 className="bold-18">{location.name}</h3>
                  <p className="regular-14 text-green-50">{location.area}</p>
                </div>
              </div>
              <p className="regular-14 text-gray-30">{location.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Guide
