// src/app/[locale]/page.tsx

import type { Metadata } from "next";
import { cache } from "react";
import { getEcompageServer } from "@/apis/queryFunctions/ecompagesFunctions";
import { asyncGetList } from "@/setup/flexbiz-api-provider/coreFunction";
import { envConfig } from "@/setup/consts";
import { slug } from "@/types/projectConsts";
import HomeClient from "./HomeClient";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";

/* =========================
   CACHE CONFIG
========================= */

export const revalidate = 5 * 60; // 30 phút
const baseUrl = "https://vietthien.com";

/* =========================
   SHARED DATA FUNCTION
========================= */

const getHomePageData = cache(async (locale: string) => {
  const homepageSlug = "du-lieu-chung-viet-thien";

  const [data, banners] = await Promise.all([
    getEcompageServer(homepageSlug, locale),
    asyncGetList<any[]>({
      collection_name: "ecombanners",
      options: {
        sort: { stt: 1 },
        condition: { status: true, shared: true, vi_tri: "home-top-sliders-vt", ngon_ngu: locale }
      },
      access_token: envConfig.PUBLIC_TOKEN,
    }).catch(() => [])
  ]);

  const sanitizedContent = (data?.content || "")
    .replace(/<[^>]*>/g, "")
    .replace(/\n/g, "")
    .replace(/&nbsp;/g, "");

  const images = [data?.meta_picture_1, data?.meta_picture_2].filter(Boolean);

  const seo = {
    title:
      data?.meta_title ||
      "Việt Thiên - Nơi gửi trọn niềm tin vào những hương vị tinh tế",

    description:
      data?.meta_description ||
      sanitizedContent ||
      "Thương hiệu Việt Thiên, tự hào tạo ra những trải nghiệm đặc biệt khi thưởng thức hương vị tinh tế từ trà, cà phê và nông sản độc đáo .",

    keywords: data?.meta_keywords,

    images: images.length ? images : ["/icon.png"],
  };

  return { data, banners, seo };
});

/* =========================
   PAGE
========================= */

export default async function Page({ params }: { params: { locale: string } }) {
  const lang = params.locale || "vi";

  const { data, banners, seo } = await getHomePageData(lang);

  return <HomeClient data={data} banners={banners} seo={seo} locale={lang} />;
}

/* =========================
   METADATA
========================= */

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const lang = params.locale || "vi";

  const { seo } = await getHomePageData(lang);

  const canonical = `${baseUrl}/${lang}`;

  return {
    title: seo.title,
    description: seo.description,

    icons: {
      icon: [{ url: "/favicon.ico" }, { url: "/icon.png", type: "image/png" }],
      apple: "/apple-icon.png",
    },

    alternates: {
      canonical,
      languages: {
        vi: `${baseUrl}/vi`,
        "x-default": `${baseUrl}/`,
      },
    },

    openGraph: {
      title: seo.title,
      description: seo.description,
      siteName: "Việt Thiên",
      url: canonical,

      images: seo.images.map((img: any) => ({
        url: appendImageUrlFromAPI({ src: img }),
        width: 1200,
        height: 630,
        alt: seo.title,
      })),

      locale: lang === "vi" ? "vi_VN" : "en_US",
      type: "website",
    },
  };
}
