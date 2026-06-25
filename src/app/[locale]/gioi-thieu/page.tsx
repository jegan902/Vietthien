// src/app/[locale]/gioi-thieu/page.tsx

import type { Metadata } from "next";
import { cache } from "react";
import { getEcompageServer } from "@/apis/queryFunctions/ecompagesFunctions";
import GioiThieuClient from "./GioiThieuClient";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";

export const revalidate = 5 * 60; // 5 minutes

const getAboutPageData = cache(async (locale: string) => {
  const slug = "trang-gioi-thieu-viet-thien";
  const commonSlug = "du-lieu-chung-viet-thien";
  
  const [data, commonData] = await Promise.all([
    getEcompageServer(slug, locale),
    getEcompageServer(commonSlug, locale)
  ]);

  const sanitizedContent = (data?.content || "")
    .replace(/<[^>]*>/g, "")
    .replace(/\n/g, " ")
    .replace(/&nbsp;/g, " ")
    .trim();

  const images = [data?.meta_picture_1, data?.meta_picture_2].filter(Boolean);

  const seo = {
    title: data?.meta_title || "Giới thiệu - Nông sản Việt Thiên",
    description: data?.meta_description || sanitizedContent || "Về chúng tôi - Nông sản Việt Thiên",
    keywords: data?.meta_keywords,
    images: images.length ? images : ["/icon.png"],
  };

  return { data, commonData, seo };
});

export default async function Page({ params }: { params: { locale: string } }) {
  const lang = params.locale || "vi";
  const { data, commonData } = await getAboutPageData(lang);

  return <GioiThieuClient initialData={data} commonData={commonData} locale={lang} />;
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const lang = params.locale || "vi";
  const { seo } = await getAboutPageData(lang);
  const canonical = `${process.env.NEXT_PUBLIC_SITE_URL}/${lang}/gioi-thieu`;

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical,
      languages: {
        vi: `${process.env.NEXT_PUBLIC_SITE_URL}/vi/gioi-thieu`,
        en: `${process.env.NEXT_PUBLIC_SITE_URL}/en/about`, // Example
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
