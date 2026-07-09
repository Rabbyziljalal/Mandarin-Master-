/** @type {import('next').NextConfig} */
const apiHost = (process.env.NEXT_PUBLIC_API_URL || '')
  .replace('https://', '')
  .replace('http://', '')
  .split('/')[0];

const nextConfig = {
  reactStrictMode: false,
  images: {
    domains: ['localhost', apiHost, 'onrender.com'].filter(Boolean),
  },
  i18n: {
    locales: ['en', 'zh', 'es', 'ar'],
    defaultLocale: 'en',
  },

}

module.exports = nextConfig
