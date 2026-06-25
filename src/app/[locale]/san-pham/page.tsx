// src/app/[locale]/san-pham/page.tsx

import type { Metadata } from "next";
import { cache } from "react";
import { getEcompageServer } from "@/apis/queryFunctions/ecompagesFunctions";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import ProductsClient from "./ProductsClient";

/* =========================
   CONFIG
========================= */
export const revalidate = 5 * 60;
const baseUrl = "https://vietthien.com";

/* =========================
   SHARED DATA
========================= */
const getProductPageData = cache(async (locale: string) => {
  const data = await getEcompageServer("san-pham-viet-thien", locale);

  const seo = {
    title: locale === "en" && (!data?.title || data.title === "Sản phẩm Việt Thiên")
      ? "Viet Thien Products"
      : (data?.title || (locale === "vi" ? "Sản phẩm Việt Thiên" : "Viet Thien Products")),
    summary: data?.summary || (locale === "vi" ? "Giải pháp xanh cho doanh nghiệp" : "Green solutions for businesses"),
    content: data?.content || "",
    picture: data?.picture || null,
    picture_2: data?.picture_2 || null,
    picture_3: data?.picture_3 || null,
    description: data?.meta_description || data?.summary || "",
    keywords: data?.meta_keywords || null,
  };

  return { data, seo };
});

/* =========================
   PAGE
========================= */
export default async function SanPhamPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale || "vi";
  const { seo } = await getProductPageData(locale);

  return <ProductsClient seo={seo} locale={locale} />;
}

/* =========================
   METADATA
========================= */
export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = params.locale || "vi";
  const { seo } = await getProductPageData(locale);

  const canonical = `${baseUrl}/${locale}/san-pham`;

  const images = [];
  if (seo.picture) {
    images.push({
      url: appendImageUrlFromAPI({ src: seo.picture, size: "xl" }),
      width: 1200,
      height: 630,
      alt: seo.title,
    });
  } else if (seo.picture_2) {
    images.push({
      url: appendImageUrlFromAPI({ src: seo.picture_2, size: "xl" }),
      width: 1200,
      height: 630,
      alt: seo.title,
    });
  }

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical,
      languages: {
        vi: `${baseUrl}/vi/san-pham`,
        "x-default": `${baseUrl}/san-pham`,
      },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      siteName: "Việt Thiên",
      url: canonical,
      images,
      locale: locale === "vi" ? "vi_VN" : "en_US",
      type: "website",
    },
  };
}
