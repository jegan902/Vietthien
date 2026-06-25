// 📁 components/DefaultSEO.tsx
"use client";

import { NextSeo } from "next-seo";
import React from "react";
import appendImageUrlFromAPI from "../utils/appendImageUrlFromAPI";
export type SEOImage = {
  src: string;
  size?: "x" | "s" | "m" | "l" | "2K" | "xl";
  alt?: string;
};

export type DefaultSEOProps = {
  seo: {
    title?: string;
    description?: string;
    type?: string;
    images?: SEOImage[];
    siteName?: string;
    canonical?: string;
    locale?: string;
  };
};

const DefaultSEO: React.FC<DefaultSEOProps> = ({ seo }) => {
  const openGraphImages =
    seo.images?.map((img) => ({
      url: appendImageUrlFromAPI({ src: img.src, size: "xl" }),
      width: 1200,
      height: 630,
      alt: img.alt || seo.siteName || "Việt Thiên",
      type: "image/*",
    })) || [];

  return (
    <NextSeo
      title={seo.title}
      description={seo.description}
      openGraph={{
        type: seo.type || "website",
        locale: seo.locale || "vi",
        url: seo.canonical,
        title: seo.title,
        description: seo.description,
        images: openGraphImages.length ? openGraphImages : undefined,
        site_name: seo.siteName || "Việt Thiên",
      }}
      twitter={{
        cardType: "summary_large_image",
      }}
    />
  );
};

export default DefaultSEO;
