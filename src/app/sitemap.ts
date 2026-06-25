import { MetadataRoute } from "next";
import { headers } from "next/headers";

export default function sitemap(): MetadataRoute.Sitemap {
  const host = headers().get("host") || "vietthien.com";
  const base = `https://${host}`;
  return [
    {
      url: `${base}/vi`,
      lastModified: new Date(),
    },
  ];
}
