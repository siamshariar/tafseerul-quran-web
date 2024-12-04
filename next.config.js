import withPWA from 'next-pwa';
import withTM from 'next-transpile-modules';

/** @type {import('next').NextConfig} */
const nextConfig = withTM(
  withPWA({
    pwa: {
      dest: 'public',
      register: true,
      skipWaiting: true, // Allow new service workers to take control immediately
      maximumFileSizeToCacheInBytes: 20 * 1024 * 1024, // 20MB cache limit for larger assets
    },
    async redirects() {
      return [
        {
          source: "/lectures",
          destination: "/lectures/UUbMys3ID_1S8D1mZuYkoG2A",
          permanent: true,
        },
        {
          source: "/opt_lecture",
          destination: "/opt_lecture/UUbMys3ID_1S8D1mZuYkoG2A",
          permanent: true,
        },
      ];
    },
    images: {
      domains: [
        "localhost",
        "tafseerulquran.com",
        "www.tafseerulquran.com",
        "i.ytimg.com",
      ],
    },
    experimental: {
      scrollRestoration: true, 
    },
    webpack(config) {
      config.resolve.fallback = { fs: false, path: false }; 
      return config;
    },
    sassOptions: {
      includePaths: ['./styles'], 
    },

    reactStrictMode: true,
    optimizeFonts: true,
    swcMinify: true,
  })
);

export default nextConfig;
