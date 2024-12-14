const withPWA = require("next-pwa")({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
});

module.exports = withPWA({
  async redirects() {
    return [
      {
        source: "/lectures",
        destination: "/lectures/UU3kG-1vBavgcATRxs0XRFQw",
        permanent: true,
      },
      {
        source: "/opt_lecture",
        destination: "/opt_lecture/UU3kG-1vBavgcATRxs0XRFQw",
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
