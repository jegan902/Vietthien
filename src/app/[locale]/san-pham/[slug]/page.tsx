import type { Metadata } from "next";
import { fetchProduct } from "@/apis/queryFunctions/productFunctions";
import { fetchEcompage } from "@/apis/queryFunctions/ecompagesFunctions";
import ProductDetailClient from "./ProductDetailClient";
import ProductIntroductionClient from "./ProductIntroductionClient";
import appendImageUrlFromAPI from "@/utils/appendImageUrlFromAPI";

export const revalidate = 60; // 1 minute

function isContentEmpty(content: any): boolean {
  if (!content || typeof content !== "string") return true;
  const clean = content.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim();
  return clean === "";
}

async function getIntroPageData(slug: string, locale: string) {
  const introSlug = `trang-san-pham-viet-thien-gioi-thieu-${slug}`;
  let introData = await fetchEcompage(introSlug, locale);

  if (locale === "en") {
    const viIntroData = await fetchEcompage(introSlug, "vi");
    if (viIntroData) {
      if (!introData) {
        introData = viIntroData;
      } else {
        if (isContentEmpty(introData.content) && viIntroData.content) {
          introData.content = viIntroData.content;
        }
        if ((!introData.add_on_data || introData.add_on_data.length === 0) && viIntroData.add_on_data) {
          introData.add_on_data = viIntroData.add_on_data;
        }
        if ((!introData.add_on_data_2 || introData.add_on_data_2.length === 0) && viIntroData.add_on_data_2) {
          introData.add_on_data_2 = viIntroData.add_on_data_2;
        }
        if (!introData.title && viIntroData.title) {
          introData.title = viIntroData.title;
        }
        if (!introData.picture && viIntroData.picture) {
          introData.picture = viIntroData.picture;
        }
      }
    }
  }
  return introData;
}

export default async function ProductDetailPage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const locale = params.locale || "vi";
  const slug = params.slug;

  // 1. Try to fetch as Introduction Page first
  const introData = await getIntroPageData(slug, locale);

  if (introData) {
    return <ProductIntroductionClient data={introData} locale={locale} slug={slug} />;
  }

  // 2. If not intro, try as Product Detail
  // Parse ma_vt from slug (last part after last hyphen)
  const parts = slug.split("-");
  const ma_vt = parts[parts.length - 1];

  const product = await fetchProduct({ ma_vt });

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Sản phẩm không tồn tại</h1>
        <p className="text-gray-500">Chúng tôi không tìm thấy sản phẩm bạn yêu cầu.</p>
      </div>
    );
  }

  return <ProductDetailClient product={product} locale={locale} />;
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const locale = params.locale || "vi";
  const slug = params.slug;

  // Check Intro Page first for metadata
  const introData = await getIntroPageData(slug, locale);

  if (introData) {
    return {
      title: introData.meta_title || introData.title,
      description: introData.meta_description,
      openGraph: {
        title: introData.meta_title || introData.title,
        description: introData.meta_description,
        images: introData.picture ? [appendImageUrlFromAPI({ src: introData.picture })] : [],
      },
    };
  }

  const parts = slug.split("-");
  const ma_vt = parts[parts.length - 1];
  const product = await fetchProduct({ ma_vt });

  if (!product) {
    return { title: "Sản phẩm không tìm thấy - Việt Thiên" };
  }

  const title = `${product.ten_vt} - Việt Thiên`;
  const description = product.chu_thich || `Mua ngay ${product.ten_vt} chính hãng tại Việt Thiên.`;
  const imageUrl = appendImageUrlFromAPI({ src: product.picture, size: "xl" });

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: imageUrl ? [imageUrl] : [],
    },
  };
}
