/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export is applied to production builds only. In `next dev`, Next 13.5's
  // export-mode check wrongly reports dynamic routes (e.g. /blog/[slug]) as missing
  // generateStaticParams() on Windows, even though they export it; `next build`
  // validates and exports them correctly.
  output: process.env.NODE_ENV === 'production' ? 'export' : undefined,
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
