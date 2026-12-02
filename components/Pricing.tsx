import Image from 'next/image'
import { EXTRAS, PACKAGES, VENUE_ACTIVITIES, VENUE_FEES } from '@/constants'

type PriceRow = { name: string; detail?: string; price: string }

const PriceCard = ({
  step,
  title,
  payTo,
  rows,
  footnote,
  dark,
}: {
  step: string
  title: string
  payTo: string
  rows: PriceRow[]
  footnote: string
  dark?: boolean
}) => (
  <div
    className={`flex flex-col gap-6 rounded-3xl border p-8 shadow-md ${
      dark ? 'border-green-90 bg-green-90 text-white' : 'bg-white'
    }`}
  >
    <div className="flex items-center gap-4">
      <span className="bold-16 flexCenter h-10 w-10 shrink-0 rounded-full bg-green-50 text-white">{step}</span>
      <div>
        <h3 className="bold-20">{title}</h3>
        <p className={`regular-14 ${dark ? 'text-gray-20' : 'text-green-50'}`}>{payTo}</p>
      </div>
    </div>
    <ul className="flex flex-col">
      {rows.map((row) => (
        <li
          key={`${row.name}-${row.detail ?? ''}`}
          className={`flexBetween gap-4 border-b py-3 last:border-b-0 ${dark ? 'border-white/10' : 'border-gray-10'}`}
        >
          <div>
            <p className="regular-16">{row.name}</p>
            {row.detail && (
              <p className={`regular-14 ${dark ? 'text-gray-20' : 'text-gray-30'}`}>{row.detail}</p>
            )}
          </div>
          <p className="bold-16 whitespace-nowrap text-right">{row.price}</p>
        </li>
      ))}
    </ul>
    <p className={`regular-14 mt-auto italic ${dark ? 'text-gray-20' : 'text-gray-30'}`}>{footnote}</p>
  </div>
)

const Pricing = () => {
  return (
    <section id="pricing" className="flexCenter flex-col scroll-mt-10">
      <div className="padding-container max-container w-full pb-24">
        <Image src="/camp.svg" alt="" width={50} height={50} />
        <p className="uppercase regular-18 -mt-1 mb-3 text-green-50">
          Clear pricing
        </p>
        <div className="flex flex-wrap justify-between gap-5 lg:gap-10">
          <h2 className="bold-40 lg:bold-64 xl:max-w-[520px]">Know What You Pay For</h2>
          <p className="regular-16 text-gray-30 xl:max-w-[520px]">
            Your total depends on your package, any extras you add, and the venue you choose. Exquisite Camping charges are shown separately from venue entrance fees and venue activities, which are set by the venue and may change. We confirm your final price before your booking is confirmed.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <PriceCard
            step="1"
            title="Your package"
            payTo="Paid to Exquisite Camping"
            dark
            rows={PACKAGES.map((pkg) => ({
              name: pkg.name,
              price: pkg.priceNote ? `${pkg.price} / ${pkg.priceNote.replace('per ', '')}` : pkg.price,
            }))}
            footnote="Prices in USD. Inclusions vary by package — see each package above."
          />
          <PriceCard
            step="2"
            title="Optional extras"
            payTo="Paid to Exquisite Camping"
            rows={EXTRAS.map((extra) => ({ name: extra.name, detail: extra.note, price: extra.price }))}
            footnote="Not included in package prices. Add them to your enquiry and we will confirm availability."
          />
          <PriceCard
            step="3"
            title="Venue entrance"
            payTo="Paid to the venue"
            rows={VENUE_FEES.flatMap((venue) =>
              venue.fees.map((fee) => ({ name: fee.name, detail: venue.venue, price: fee.price }))
            )}
            footnote="Indicative fees, set by the venue and subject to change. Not included in our package prices."
          />
          <PriceCard
            step="4"
            title="Venue activities"
            payTo="Arranged with the venue"
            rows={VENUE_ACTIVITIES.map((activity) => ({
              name: activity.name,
              detail: activity.venue,
              price: activity.price,
            }))}
            footnote="Not included in our packages. Availability and charges are confirmed before your booking."
          />
        </div>
      </div>
    </section>
  )
}

export default Pricing
