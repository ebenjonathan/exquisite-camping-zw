import Image from 'next/image'
import { GENERAL_ENQUIRY_MESSAGE, whatsappLink } from '@/constants'

// Persistent floating WhatsApp contact, visible on every page and screen size.
const WhatsAppButton = () => {
  return (
    <a
      href={whatsappLink(GENERAL_ENQUIRY_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Exquisite Camping on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-green-50 p-4 text-white shadow-2xl transition-all hover:bg-green-90 lg:bottom-8 lg:right-8"
    >
      <Image src="/whatsapp.svg" alt="" width={28} height={28} />
      <span className="bold-16 hidden whitespace-nowrap pr-2 md:inline">Enquire on WhatsApp</span>
    </a>
  )
}

export default WhatsAppButton
