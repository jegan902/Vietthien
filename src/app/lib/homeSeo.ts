// src/lib/homeSeo.ts
import type { Metadata } from "next";
import { fetchEcompage } from "@/apis/queryFunctions/ecompagesFunctions";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";
import { slug } from "@/types/projectConsts";

const base = "https://vietthien.com";

export async function getHomeSEO(locale: string): Promise<Metadata> {
  let data: any = null;
  try {
    data = await fetchEcompage(slug.HOMEPAGE, locale);
  } catch (error) {
    console.error("getHomeSEO failed:", error);
  }

  const title =
    data?.meta_title ||
    "Việt Thiên - Nơi gửi trọn niềm tin vào những hương vị tinh tế";

  const description =
    data?.meta_description ||
    "Thương hiệu Việt Thiên, tự hào tạo ra những trải nghiệm đặc biệt khi thưởng thức hương vị tinh tế từ trà, cà phê và nông sản độc đáo.";

  const canonical = locale === "vi" ? `${base}/` : `${base}/${locale}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        vi: `${base}/`,
        en: `${base}/en`,
        // zh: `${base}/cn`,
        "x-default": `${base}/`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Việt Thiên",
      images: [data?.meta_picture_1, data?.meta_picture_2]
        .filter(Boolean)
        .map((img) => ({
          url: appendImageUrlFromAPI({ src: img }),
          width: 1200,
          height: 630,
        })),
    },
  };
}
