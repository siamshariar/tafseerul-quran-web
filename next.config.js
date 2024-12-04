const withPWA = require("next-pwa")({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
});

module.exports = withPWA({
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
});
