const previewApiOrigin = process.env.VITE_API_PROXY_ORIGIN?.replace(/\\/+$/, "");
const productionApiOrigin = "https://dar-al-shams-marketing-api.onrender.com";
const apiOrigin = previewApiOrigin || (process.env.VERCEL_ENV === "production" ? productionApiOrigin : "");

export const config = {
  rewrites: apiOrigin
    ? [
        {
          source: "/api/:path*",
          destination: `${apiOrigin}/api/:path*`,
        },
      ]
    : [],
  headers: [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "DENY" },
        {
          key: "Permissions-Policy",
          value: "camera=(), microphone=(), geolocation=()",
        },
      ],
    },
  ],
};
