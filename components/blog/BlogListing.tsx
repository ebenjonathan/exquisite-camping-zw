import Image from 'next/image'
import { BlogPost, CategoryKey } from '@/lib/blog'
import CategoryNav from './CategoryNav'
import { FeaturedPostCard, PostCard } from './PostCard'

// Shared layout for the blog landing page and category pages.
const BlogListing = ({
  eyebrow,
  title,
  intro,
  posts,
  active,
  featureFirst = false,
}: {
  eyebrow: string
  title: string
  intro: string
  posts: BlogPost[]
  active?: CategoryKey
  featureFirst?: boolean
}) => {
  const [featured, ...rest] = posts
  const grid = featureFirst ? rest : posts

  return (
    <section className="flexCenter flex-col">
      <div className="padding-container max-container w-full py-10 pb-24 lg:py-20">
        <Image src="/camp.svg" alt="" width={50} height={50} />
        <p className="uppercase regular-18 -mt-1 mb-3 text-green-50">{eyebrow}</p>
        <div className="flex flex-wrap justify-between gap-5 lg:gap-10">
          <h1 className="bold-40 lg:bold-64 xl:max-w-[620px]">{title}</h1>
          <p className="regular-16 text-gray-30 xl:max-w-[520px]">{intro}</p>
        </div>

        <div className="mt-10">
          <CategoryNav active={active} />
        </div>

        {featureFirst && featured && (
          <div className="mt-10">
            <FeaturedPostCard post={featured} />
          </div>
        )}

        <ul className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {grid.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default BlogListing
