import { BUSINESS, FOOTER_CONTACT_INFO, FOOTER_LINKS, SOCIALS } from '@/constants'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Logo from './Logo'

const Footer = () => {
  return (
    <footer className="flexCenter mb-24">
      <div className="padding-container max-container flex w-full flex-col gap-14">
        <div className="flex flex-col items-start justify-center gap-[10%] md:flex-row">
          <div className="mb-10 flex flex-col gap-4">
            <Link href="/#home" aria-label="Exquisite Camping ZW — home">
              <Logo variant="stacked" width={200} />
            </Link>
            <p className="regular-14 max-w-[220px] text-gray-30">
              Luxury glamping, picnics and outdoor occasions in {BUSINESS.location}.
            </p>
          </div>

          <div className='flex flex-wrap gap-10 sm:justify-between md:flex-1'>
            {FOOTER_LINKS.map((columns) => (
              <FooterColumn title={columns.title} key={columns.title}>
                <ul className="regular-14 flex flex-col gap-4 text-gray-30">
                  {columns.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="transition-all hover:text-green-50">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </FooterColumn>
            ))}

            <div className="flex flex-col gap-5">
              <FooterColumn title={FOOTER_CONTACT_INFO.title}>
                <ul className="regular-14 flex flex-col gap-4 text-gray-30">
                  {FOOTER_CONTACT_INFO.links.map((link) => {
                    const content = (
                      <>
                        <p className="whitespace-nowrap">
                          {link.label}:
                        </p>
                        <p className="medium-14 whitespace-nowrap text-blue-70">
                          {link.value}
                        </p>
                      </>
                    )
                    return (
                      <li key={link.label}>
                        {link.href ? (
                          <a
                            href={link.href}
                            className="flex gap-4 md:flex-col lg:flex-row"
                            {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          >
                            {content}
                          </a>
                        ) : (
                          <div className="flex gap-4 md:flex-col lg:flex-row">{content}</div>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </FooterColumn>
            </div>

            <div className="flex flex-col gap-5">
              <FooterColumn title={SOCIALS.title}>
                <ul className="regular-14 flex gap-4 text-gray-30">
                  {SOCIALS.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${BUSINESS.name} on ${link.label}`}>
                        <Image src={link.icon} alt="" width={24} height={24} />
                      </a>
                    </li>
                  ))}
                </ul>
              </FooterColumn>
            </div>
          </div>
        </div>

        <div className="border bg-gray-20" />
        <p className="regular-14 w-full text-center text-gray-30">
          {new Date().getFullYear()} {BUSINESS.name} | All rights reserved
        </p>
      </div>
    </footer>
  )
}

type FooterColumnProps = {
  title: string;
  children: React.ReactNode;
}

const FooterColumn = ({ title, children }: FooterColumnProps) => {
  return (
    <div className="flex flex-col gap-5">
      <h4 className="bold-18 whitespace-nowrap">{title}</h4>
      {children}
    </div>
  )
}

export default Footer
