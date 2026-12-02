import React from 'react'
import Button from './Button'
import { ChatScreen, PackagesScreen } from './PhoneMockup'
import { GENERAL_ENQUIRY_MESSAGE, whatsappLink } from '@/constants'

// Promotional call-to-action section (originally the "Get the app" banner).
const GetApp = () => {
  return (
    <section className="flexCenter w-full flex-col pb-[100px]">
      <div className="get-app">
        <div className="z-20 flex w-full flex-1 flex-col items-start justify-center gap-12">
          <h2 className="bold-40 lg:bold-64 xl:max-w-[420px]">Plan your occasion</h2>
          <p className="regular-16 text-gray-10">
            A romantic getaway, a birthday surprise, a proposal or a day out with the family — tell us what you are celebrating and we will prepare the setup around it.
          </p>
          <div className="flex w-full flex-col gap-3 whitespace-nowrap xl:flex-row">
            <Button
              title="Enquire on WhatsApp"
              icon="/whatsapp-green.svg"
              variant="btn_white"
              href={whatsappLink(GENERAL_ENQUIRY_MESSAGE)}
              external
              full
            />
            <Button
              title="Book Your Experience"
              icon="/calendar.svg"
              variant="btn_dark_green_outline"
              href="#booking"
              full
            />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end">
          <div className="relative h-[520px] w-full max-w-[440px] sm:h-[560px]">
            <PackagesScreen className="absolute right-0 top-0 h-[480px] w-[220px] sm:h-[540px] sm:w-[250px]" />
            <ChatScreen className="absolute left-0 top-16 z-10 h-[480px] w-[230px] sm:h-[540px] sm:w-[260px]" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default GetApp
