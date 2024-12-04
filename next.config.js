const withPWA = require("next-pwa");

module.exports = withPWA({
  pwa: {
    dest: "public",
    disable: process.env.NODE_ENV === "development",
    register: true,
    // Uncomment the following line to enable skipWaiting functionality:
    // skipWaiting: true,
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
  webpack: (config) => {
    // Switch to memory caching to avoid serialization warnings
    config.cache = { type: "memory" };
    return config;
  },
});
