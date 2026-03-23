/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['api.qurancdn.com', 'cdn.islamic.network'],
  },
  env: {
    NEXT_PUBLIC_RAZORPAY_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  },
};

module.exports = nextConfig;
