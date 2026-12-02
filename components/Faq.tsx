import Image from 'next/image'
import { FAQS } from '@/constants'

const Faq = () => {
  return (
    <section id="faq" className="flexCenter flex-col scroll-mt-10">
      <div className="padding-container max-container w-full pb-24">
        <Image src="/camp.svg" alt="" width={50} height={50} />
        <p className="uppercase regular-18 -mt-1 mb-3 text-green-50">
          Good to know
        </p>
        <h2 className="bold-40 lg:bold-64">Questions & Answers</h2>

        <div className="mt-14 flex flex-col gap-4">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group rounded-3xl border bg-white px-8 py-6 shadow-md">
              <summary className="bold-18 flexBetween cursor-pointer list-none gap-4 [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span className="bold-20 flexCenter h-8 w-8 shrink-0 rounded-full bg-green-50 text-white transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="regular-16 mt-4 text-gray-30">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq
