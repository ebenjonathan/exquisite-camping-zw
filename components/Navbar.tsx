'use client'

import { useState } from "react"
import { NAV_LINKS } from "@/constants"
import Image from "next/image"
import Link from "next/link"
import Button from "./Button"
import Logo from "./Logo"

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <nav className="flexBetween max-container padding-container relative z-30 py-5" aria-label="Main">
      <Link href="/#home" aria-label="Exquisite Camping ZW — home">
        <Logo priority />
      </Link>

      <ul className="hidden h-full gap-8 xl:flex 2xl:gap-12">
        {NAV_LINKS.map((link) => (
          <li key={link.key} className="flexCenter">
            <Link href={link.href} className="regular-16 text-gray-50 flexCenter cursor-pointer pb-1.5 transition-all hover:font-bold">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="xl:flexCenter hidden">
        <Button
          title="Book Now"
          icon="/calendar.svg"
          variant="btn_dark_green"
          href="/#booking"
        />
      </div>

      <button
        type="button"
        className="inline-block xl:hidden"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        <Image
          src={open ? "/menu-close.svg" : "/menu.svg"}
          alt=""
          width={32}
          height={32}
          className="cursor-pointer"
        />
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute left-6 right-6 top-full flex flex-col gap-6 rounded-3xl border bg-white p-8 shadow-md xl:hidden"
        >
          <ul className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  className="regular-16 text-gray-50 transition-all hover:font-bold"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button
            title="Book Your Experience"
            variant="btn_dark_green"
            href="/#booking"
            full
            onClick={() => setOpen(false)}
          />
        </div>
      )}
    </nav>
  )
}

export default Navbar
