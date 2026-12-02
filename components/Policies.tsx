import Image from 'next/image'
import {
  BOOKING_TIMES,
  CANCELLATION_POLICY,
  DEPOSIT_POLICY,
  GROUND_SUPPORT,
  SUPPORT_MESSAGE,
  WEATHER_POLICY,
  whatsappLink,
} from '@/constants'
import Button from './Button'

const Card = ({
  icon,
  title,
  children,
  dark = false,
  className = '',
}: {
  icon: string
  title: string
  children: React.ReactNode
  dark?: boolean
  className?: string
}) => (
  <div
    className={`flex flex-col gap-6 rounded-3xl border p-8 shadow-md ${
      dark ? 'border-green-90 bg-green-90 text-white' : 'bg-white'
    } ${className}`}
  >
    <div className="flex items-center gap-4">
      <div className="rounded-full bg-green-50 p-3">
        <Image src={icon} alt="" width={22} height={22} />
      </div>
      <h3 className="bold-20">{title}</h3>
    </div>
    {children}
  </div>
)

const Bullets = ({ items, dark = false }: { items: string[]; dark?: boolean }) => (
  <ul className="flex flex-col gap-3">
    {items.map((item) => (
      <li key={item} className={`regular-16 flex items-start gap-3 ${dark ? 'text-gray-10' : 'text-gray-50'}`}>
        <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-green-50" aria-hidden="true" />
        {item}
      </li>
    ))}
  </ul>
)

const TimesCard = ({ kind }: { kind: 'day' | 'night' }) => {
  const t = BOOKING_TIMES[kind]
  const dark = kind === 'night'
  return (
    <Card icon="/calendar.svg" title={t.label} dark={dark}>
      <p className="bold-32">{t.hours}</p>
      <Bullets items={[t.ready, t.leave, t.extra]} dark={dark} />
    </Card>
  )
}

const Policies = () => {
  return (
    <section id="policies" className="flexCenter flex-col scroll-mt-10">
      <div className="padding-container max-container w-full pb-24">
        <Image src="/camp.svg" alt="" width={50} height={50} />
        <p className="uppercase regular-18 -mt-1 mb-3 text-green-50">Before you book</p>
        <div className="flex flex-wrap justify-between gap-5 lg:gap-10">
          <h2 className="bold-40 lg:bold-64 xl:max-w-[520px]">Booking Information</h2>
          <p className="regular-16 text-gray-30 xl:max-w-[520px]">
            Booking times, deposits, cancellations and what happens if the weather turns — everything you need to know before you send your enquiry.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <TimesCard kind="day" />
          <TimesCard kind="night" />

          <Card icon="/tent.svg" title="Deposit">
            <Bullets items={DEPOSIT_POLICY.points} />
          </Card>

          <Card icon="/folded-map.svg" title="Cancellations">
            <div>
              <h4 className="bold-16">{CANCELLATION_POLICY.standard.title}</h4>
              <ul className="mt-2 flex flex-col">
                {CANCELLATION_POLICY.standard.tiers.map((tier) => (
                  <li key={tier.when} className="flexBetween gap-4 border-b border-gray-10 py-3 last:border-b-0">
                    <p className="regular-16 text-gray-50">{tier.when}</p>
                    <p className="bold-16 text-right">{tier.outcome}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl bg-green-50/10 p-5">
              <h4 className="bold-16">{CANCELLATION_POLICY.special.title}</h4>
              <p className="regular-14 text-gray-50">{CANCELLATION_POLICY.special.intro}</p>
              <Bullets items={CANCELLATION_POLICY.special.points} />
            </div>
          </Card>

          <Card icon="/location.svg" title="Weather & the rainy season">
            <p className="regular-16 text-gray-50">{WEATHER_POLICY.season}</p>
            <p className="regular-16 text-gray-90">
              <strong>Free reschedule:</strong> {WEATHER_POLICY.reschedule.replace(/^If /, 'if ')}
            </p>
            <div>
              <p className="bold-16 mb-3">{WEATHER_POLICY.definitionIntro}</p>
              <Bullets items={WEATHER_POLICY.definition} />
            </div>
            <p className="regular-14 italic text-gray-30">
              {WEATHER_POLICY.proceed} {WEATHER_POLICY.clarification}
            </p>
          </Card>

          <Card icon="/whatsapp.svg" title="Support during your booking" dark>
            <Bullets items={GROUND_SUPPORT.points} dark />
            <div className="mt-auto">
              <Button
                title="Contact Support on WhatsApp"
                icon="/whatsapp-green.svg"
                variant="btn_white"
                href={whatsappLink(SUPPORT_MESSAGE)}
                external
              />
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default Policies
