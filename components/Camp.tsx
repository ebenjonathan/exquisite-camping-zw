import { BUSINESS, EXPERIENCES } from "@/constants";
import Image from "next/image";
import Photo from "./Photo";
import type { PhotoKey } from "@/lib/photos";

interface CampProps {
  backgroundImage: PhotoKey;
  title: string;
  subtitle: string;
  highlight: string;
}

const CampSite = ({ backgroundImage, title, subtitle, highlight }: CampProps) => {
  return (
    <div className="relative h-full w-full min-w-[1100px] overflow-hidden lg:rounded-r-5xl 2xl:rounded-5xl">
     <Photo
       photo={backgroundImage}
       sizes="1100px"
       className="absolute inset-0 h-full w-full object-cover"
     />
     {/* Keeps the white text legible over bright daylight photos */}
     <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/5 to-black/60" aria-hidden="true" />
     <div className="relative flex h-full flex-col items-start justify-between p-6 lg:px-20 lg:py-10">
      <div className="flexCenter gap-4">
        <div className="rounded-full bg-green-50 p-4">
          <Image
            src="/folded-map.svg"
            alt=""
            width={28}
            height={28}
          />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="bold-18 text-white">{title}</h3>
          <p className="regular-14 text-white">{subtitle}</p>
        </div>
      </div>

      <div className="flexCenter gap-6">
        <p className="bold-16 md:bold-20 text-white">{highlight}</p>
        <a
          href="#packages"
          className="regular-14 md:regular-16 rounded-full border border-white px-5 py-2 text-white transition-all hover:bg-white hover:text-green-90"
        >
          Explore Packages
        </a>
      </div>
     </div>
    </div>
  )
}

const Camp = () => {
  return (
    <section id="experiences" className="2xl:max-container relative flex flex-col py-10 lg:mb-10 lg:py-20 xl:mb-20">
      <h2 className="sr-only">Our experiences</h2>
      <div className="hide-scrollbar flex h-[340px] w-full items-start justify-start gap-8 overflow-x-auto lg:h-[400px] xl:h-[640px]">
        {EXPERIENCES.map((experience) => (
          <CampSite
            key={experience.key}
            backgroundImage={experience.image}
            title={experience.title}
            subtitle={experience.subtitle}
            highlight={experience.highlight}
          />
        ))}
      </div>

      <div className="flexEnd mt-10 px-6 lg:-mt-60 lg:mr-6">
        <div className="bg-green-50 p-8 lg:max-w-[500px] xl:max-w-[734px] xl:rounded-5xl xl:px-16 xl:py-20 relative w-full overflow-hidden rounded-3xl">
          <p className="regular-24 md:regular-32 2xl:regular-64 capitalize text-white">
            <strong>Relax. Explore.</strong> Enjoy.
          </p>
          <p className="regular-14 xl:regular-16 mt-5 text-white">
            We create thoughtfully styled outdoor experiences that bring together the beauty of nature and the comfort of a well-prepared setting. From romantic glamping escapes and relaxed picnics to birthdays, proposals and group experiences, {BUSINESS.name} takes care of the setup and breakdown so you can focus on making memories.
          </p>
          <Image
            src="/quote.svg"
            alt=""
            width={186}
            height={219}
            className="camp-quote"
          />
        </div>
      </div>
    </section>
  )
}

export default Camp
