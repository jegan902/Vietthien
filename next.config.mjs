import bundleAnalyzer from "@next/bundle-analyzer";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  pageExtensions: [
    "page.tsx",
    "page.ts",
    "page.jsx",
    "page.js",
    "tsx",
    "ts",
    "jsx",
    "js",
  ],
  images: {
    formats: ["image/avif", "image/webp"],
    domains: [
      "localhost",
      "picsum.photos",
      "api.flexzen.app",
      "https://vietthien.com/",
      "online.gov.vn",
      "images.pexels.com",
    ],
    // deviceSizes: [640, 1080, 1920],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: "https", hostname: "api.flexzen.app" },
      { protocol: "https", hostname: "online.gov.vn" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
    unoptimized: false,
  },
  env: {
    SITE_URL: process.env.SITE_URL,
    referral_url: process.env.referral_url,
    server_url: process.env.server_url,
    server_url_report: process.env.server_url_report,
    production_url: process.env.production_url,
    app_url: process.env.app_url,
    app_code: process.env.app_code,
    again_link: process.env.again_link,
    id_app: process.env.id_app,
    public_token: process.env.public_token,
    trustkey: process.env.trustkey,
    GOOGLE_MAPS_APIKEY: process.env.GOOGLE_MAPS_APIKEY,
    GOOGLE_RECAPTCHA_SITE_KEY: process.env.GOOGLE_RECAPTCHA_SITE_KEY,
    group_id: process.env.group_id,
    group_id_zenone: process.env.group_id_zenone,
    google_client_id: process.env.google_client_id,
    google_secret: process.env.google_secret,
    google_api_key: process.env.google_api_key,
    facebook_app_id: process.env.facebook_app_id,
    facebook_page_id: process.env.facebook_page_id,
    app_name: process.env.app_name,
    app_name_en: process.env.app_name_en,
    DEFAULT_STALE_TIME: process.env.DEFAULT_STALE_TIME || "60000",
    NEWS_LOADING_LIMIT: process.env.NEWS_LOADING_LIMIT || "8",
    COLLECTION_LOADING_NUMBER: process.env.COLLECTION_LOADING_NUMBER || "16",
    ECOM_WARE_HOUSE_ID: process.env.ECOM_WARE_HOUSE_ID,
    SELLER_CODE_KH: process.env.SELLER_CODE_KH,
    SELLER_CHANNEL_CODE: process.env.SELLER_CHANNEL_CODE,
    ENABLE_MOCK_USER_SIGNUP: process.env.ENABLE_MOCK_USER_SIGNUP || "false",
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  productionBrowserSourceMaps: true,
  experimental: {},
};
const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

export default withBundleAnalyzer(nextConfig);
