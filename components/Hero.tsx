import Image from 'next/image'
import Button from './Button'
import { BUSINESS } from '@/constants'

const Hero = () => {
  return (
    <section id="home" className="max-container padding-container flex flex-col gap-20 py-10 pb-32 md:gap-28 lg:py-20 xl:flex-row">
      <div className="hero-map" />

      <div className="relative z-20 flex flex-1 flex-col xl:w-1/2">
        <Image
          src="/camp.svg"
          alt=""
          width={50}
          height={50}
          className="absolute left-[-5px] top-[-30px] w-10 lg:w-[50px]"
        />
        <h1 className="bold-52 lg:bold-88">Luxury Glamping in Harare</h1>
        <p className="regular-16 mt-6 text-gray-30 xl:max-w-[520px]">
          Enjoy the outdoors without organising the setup yourself. Choose your experience — a romantic glamping escape, a picnic, a birthday or a proposal — and arrive to a beautifully prepared setup, ready to relax.
        </p>

        <div className="my-11 flex flex-wrap items-center gap-5">
          <p className="bold-16 lg:bold-20 text-blue-70">
            From $50
            <span className="regular-16 lg:regular-20 ml-1">per tent</span>
          </p>
          <span className="hidden h-6 w-px bg-gray-20 sm:block" aria-hidden="true" />
          <p className="bold-16 lg:bold-20 text-green-50">{BUSINESS.tagline}</p>
        </div>

        <div className="flex flex-col w-full gap-3 sm:flex-row">
          <Button
            title="Book Your Experience"
            variant="btn_green"
            href="#booking"
          />
          <Button
            title="Explore Packages"
            variant="btn_white_text"
            href="#packages"
          />
        </div>
      </div>

      <div className="relative flex flex-1 items-start">
        <div className="relative z-20 flex w-[268px] flex-col gap-8 rounded-3xl bg-green-90 px-7 py-8">

           <div className="flex flex-col">
            <div className="flexBetween">
              <p className="regular-16 text-gray-20">Featured venue</p>
              <Image src="/folded-map.svg" alt="" width={24} height={24} />
            </div>
            <p className="bold-20 text-white">Haka Game Park</p>
            <p className="regular-14 text-gray-20">Msasa, Harare</p>
          </div>

          <div className="flexBetween">
            <div className="flex flex-col">
              <p className="regular-16 block text-gray-20">Glamping</p>
              <p className="bold-20 text-white">$50/tent</p>
            </div>
            <div className="flex flex-col">
              <p className="regular-16 block text-gray-20">Bookings</p>
              <p className="bold-20 text-white">Day & night</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
